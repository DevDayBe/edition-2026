using Microsoft.EntityFrameworkCore;

namespace IotApi.Data;

/// <summary>
/// Génère un parc IoT de démo : 12 équipements sur 3 sites, 7 jours de mesures horaires,
/// avec quelques anomalies injectées volontairement (pics, dérive, capteur figé, coupure).
/// Déterministe (seed fixe) pour que la démo soit reproductible.
/// </summary>
public static class Seeder
{
    private const int Hours = 7 * 24;

    private enum Pattern { Normal, Spikes, Drift, Stuck, Dropout }

    private sealed record Spec(string Name, string Type, string Site, string Unit,
        double Baseline, double Amplitude, double Noise, double NominalMin, double NominalMax, Pattern Pattern);

    private static readonly Spec[] Specs =
    [
        new("TEMP-MONS-01",  "Capteur de température", "Mons",      "°C",  21,   2,    0.3, 15,  28,  Pattern.Normal),
        new("TEMP-MONS-02",  "Capteur de température", "Mons",      "°C",  22,   2,    0.3, 15,  28,  Pattern.Spikes),
        new("ENER-MONS-01",  "Compteur d'énergie",     "Mons",      "kW",  42,  15,    2,    0,  90,  Pattern.Normal),
        new("BRK-MONS-01",   "Disjoncteur connecté",   "Mons",      "A",   16,   6,    0.8,  0, 32,  Pattern.Normal),
        new("TEMP-BXL-01",   "Capteur de température", "Bruxelles", "°C",  20,   2.5,  0.3, 15,  28,  Pattern.Normal),
        new("ENER-BXL-01",   "Compteur d'énergie",     "Bruxelles", "kW",  55,  20,    2,    0,  90,  Pattern.Drift),
        new("HUM-BXL-01",    "Capteur d'humidité",     "Bruxelles", "%",   45,   8,    1,   30,  70,  Pattern.Normal),
        new("EVSE-BXL-01",   "Borne de recharge",      "Bruxelles", "kW",  11,   9,    1,    0,  22,  Pattern.Normal),
        new("TEMP-LGE-01",   "Capteur de température", "Liège",     "°C",  19,   2,    0.3, 15,  28,  Pattern.Stuck),
        new("ENER-LGE-01",   "Compteur d'énergie",     "Liège",     "kW",  38,  12,    2,    0,  90,  Pattern.Normal),
        new("BRK-LGE-01",    "Disjoncteur connecté",   "Liège",     "A",   14,   5,    0.8,  0, 32,  Pattern.Spikes),
        new("EVSE-LGE-01",   "Borne de recharge",      "Liège",     "kW",  10,   8,    1,    0,  22,  Pattern.Dropout),
    ];

    public static async Task SeedAsync(IotDbContext db, ILogger logger, CancellationToken ct = default)
    {
        await db.Database.EnsureCreatedAsync(ct);
        if (await db.Devices.AnyAsync(ct))
        {
            return;
        }

        var random = new Random(42);
        var now = new DateTimeOffset(DateTime.UtcNow.Year, DateTime.UtcNow.Month, DateTime.UtcNow.Day,
            DateTime.UtcNow.Hour, 0, 0, TimeSpan.Zero);
        var start = now.AddHours(-Hours);

        foreach (var spec in Specs)
        {
            var device = new Device
            {
                Name = spec.Name,
                Type = spec.Type,
                Site = spec.Site,
                Unit = spec.Unit,
                NominalMin = spec.NominalMin,
                NominalMax = spec.NominalMax,
                Status = DeviceStatus.Online,
            };

            for (var h = 0; h <= Hours; h++)
            {
                var ts = start.AddHours(h);
                if (spec.Pattern == Pattern.Dropout && h > Hours - 6)
                {
                    break; // plus de mesures depuis 6 h : équipement hors ligne
                }

                var daily = Math.Sin((ts.Hour - 6) / 24.0 * 2 * Math.PI);
                var value = spec.Baseline + spec.Amplitude * daily + Gaussian(random) * spec.Noise;

                switch (spec.Pattern)
                {
                    case Pattern.Spikes when h is 40 or 97 or 150 or 160:
                        value += spec.Amplitude * 5;
                        break;
                    case Pattern.Drift when h > Hours - 48:
                        value += (h - (Hours - 48)) * 0.9; // dérive progressive sur 48 h
                        break;
                    case Pattern.Stuck when h > Hours - 30:
                        value = Math.Round(spec.Baseline + 0.4, 1); // valeur figée
                        break;
                }

                device.Measurements.Add(new Measurement { Timestamp = ts, Value = Math.Round(value, 2) });
            }

            var last = device.Measurements[^1];
            device.LastValue = last.Value;
            device.LastSeen = last.Timestamp;

            switch (spec.Pattern)
            {
                case Pattern.Spikes:
                    device.Status = DeviceStatus.Warning;
                    device.Errors.Add(Error("E-THRESHOLD", "Dépassement du seuil haut", start.AddHours(150)));
                    device.Errors.Add(Error("E-THRESHOLD", "Dépassement du seuil haut", start.AddHours(160)));
                    break;
                case Pattern.Drift:
                    device.Status = DeviceStatus.Warning;
                    device.Errors.Add(Error("W-DRIFT", "Consommation en hausse continue", now.AddHours(-6)));
                    break;
                case Pattern.Stuck:
                    device.Errors.Add(Error("W-NOVAR", "Aucune variation de mesure détectée", now.AddHours(-2)));
                    break;
                case Pattern.Dropout:
                    device.Status = DeviceStatus.Offline;
                    device.Errors.Add(Error("E-COMM", "Perte de communication avec la passerelle", now.AddHours(-5)));
                    break;
            }

            db.Devices.Add(device);
        }

        await db.SaveChangesAsync(ct);
        logger.LogInformation("Parc IoT de démo initialisé : {DeviceCount} équipements, {Hours} h de mesures", Specs.Length, Hours);
    }

    private static DeviceError Error(string code, string message, DateTimeOffset ts) =>
        new() { Code = code, Message = message, Timestamp = ts };

    private static double Gaussian(Random random)
    {
        var u1 = 1.0 - random.NextDouble();
        var u2 = random.NextDouble();
        return Math.Sqrt(-2.0 * Math.Log(u1)) * Math.Sin(2.0 * Math.PI * u2);
    }
}
