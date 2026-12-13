using System.ComponentModel;
using IotApi.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.AI;

namespace IotApi.Chat;

/// <summary>
/// Fonctions de consultation contrôlées exposées au LLM.
/// Lecture seule, résultats bornés : le modèle n'a jamais accès direct à la base.
/// </summary>
public sealed class FleetTools(IotDbContext db)
{
    public IList<AITool> AsTools() =>
    [
        AIFunctionFactory.Create(GetFleetSummaryAsync, "get_fleet_summary"),
        AIFunctionFactory.Create(FindDevicesAsync, "find_devices"),
        AIFunctionFactory.Create(GetDeviceDetailsAsync, "get_device_details"),
        AIFunctionFactory.Create(GetMeasurementStatsAsync, "get_measurement_stats"),
    ];

    [Description("Résumé du parc : nombre d'équipements par statut et par site.")]
    public async Task<object> GetFleetSummaryAsync()
    {
        var devices = await db.Devices.AsNoTracking().ToListAsync();
        return new
        {
            total = devices.Count,
            byStatus = devices.GroupBy(d => d.Status.ToString()).ToDictionary(g => g.Key, g => g.Count()),
            bySite = devices.GroupBy(d => d.Site).ToDictionary(g => g.Key, g => g.Count()),
        };
    }

    [Description("Liste les équipements, avec filtres optionnels par site (Mons, Bruxelles, Liège), statut (Online, Warning, Offline) ou type.")]
    public async Task<object> FindDevicesAsync(
        [Description("Site, optionnel")] string? site = null,
        [Description("Statut : Online, Warning ou Offline, optionnel")] string? status = null,
        [Description("Type d'équipement (mot-clé), optionnel")] string? type = null)
    {
        var query = db.Devices.AsNoTracking().AsQueryable();
        if (!string.IsNullOrWhiteSpace(site))
        {
            query = query.Where(d => d.Site.ToLower() == site.ToLower());
        }
        if (Enum.TryParse<DeviceStatus>(status, ignoreCase: true, out var parsedStatus))
        {
            query = query.Where(d => d.Status == parsedStatus);
        }
        if (!string.IsNullOrWhiteSpace(type))
        {
            query = query.Where(d => d.Type.ToLower().Contains(type.ToLower()));
        }

        return await query
            .OrderBy(d => d.Name)
            .Take(50)
            .Select(d => new { d.Name, d.Type, d.Site, Status = d.Status.ToString(), d.LastValue, d.Unit, d.LastSeen })
            .ToListAsync();
    }

    [Description("Détails d'un équipement par son nom (ex. TEMP-MONS-02) : statut, dernière valeur, plage nominale et erreurs récentes.")]
    public async Task<object> GetDeviceDetailsAsync([Description("Nom de l'équipement")] string deviceName)
    {
        var device = await db.Devices.AsNoTracking()
            .Include(d => d.Errors.OrderByDescending(e => e.Timestamp).Take(10))
            .FirstOrDefaultAsync(d => d.Name.ToUpper() == deviceName.ToUpper());

        if (device is null)
        {
            return new { error = $"Équipement '{deviceName}' introuvable." };
        }

        return new
        {
            device.Name,
            device.Type,
            device.Site,
            Status = device.Status.ToString(),
            device.LastValue,
            device.Unit,
            device.LastSeen,
            nominalRange = new { min = device.NominalMin, max = device.NominalMax },
            recentErrors = device.Errors.Select(e => new { e.Code, e.Message, e.Timestamp }),
        };
    }

    [Description("Statistiques des mesures d'un équipement sur les N dernières heures : min, max, moyenne, dernière valeur.")]
    public async Task<object> GetMeasurementStatsAsync(
        [Description("Nom de l'équipement")] string deviceName,
        [Description("Fenêtre en heures (1 à 168)")] int hours = 24)
    {
        hours = Math.Clamp(hours, 1, 168);
        var device = await db.Devices.AsNoTracking().FirstOrDefaultAsync(d => d.Name.ToUpper() == deviceName.ToUpper());
        if (device is null)
        {
            return new { error = $"Équipement '{deviceName}' introuvable." };
        }

        var values = await MeasurementQueries.LastHours(db, device.Id, hours).Select(m => m.Value).ToListAsync();
        if (values.Count == 0)
        {
            return new { device.Name, hours, count = 0 };
        }

        return new
        {
            device.Name,
            device.Unit,
            hours,
            count = values.Count,
            min = values.Min(),
            max = values.Max(),
            avg = Math.Round(values.Average(), 2),
            last = values[^1],
        };
    }
}
