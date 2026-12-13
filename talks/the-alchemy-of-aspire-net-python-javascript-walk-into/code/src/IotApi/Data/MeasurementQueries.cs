namespace IotApi.Data;

public static class MeasurementQueries
{
    /// <summary>
    /// Mesures des N dernières heures, relatives à la dernière mesure de l'équipement
    /// (et non à l'heure courante) : les données de démo restent exploitables quel que soit le jour.
    /// </summary>
    public static IQueryable<Measurement> LastHours(IotDbContext db, int deviceId, int hours)
    {
        var deviceMeasurements = db.Measurements.Where(m => m.DeviceId == deviceId);
        var latest = deviceMeasurements.Max(m => (DateTimeOffset?)m.Timestamp) ?? DateTimeOffset.UtcNow;
        var from = latest.AddHours(-hours);
        return deviceMeasurements.Where(m => m.Timestamp > from).OrderBy(m => m.Timestamp);
    }
}
