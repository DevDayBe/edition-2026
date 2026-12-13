namespace IotApi.Data;

public enum DeviceStatus { Online, Warning, Offline }

public class Device
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public required string Type { get; set; }
    public required string Site { get; set; }
    public required string Unit { get; set; }
    public DeviceStatus Status { get; set; }
    public double LastValue { get; set; }
    public DateTimeOffset LastSeen { get; set; }
    public double NominalMin { get; set; }
    public double NominalMax { get; set; }

    public List<Measurement> Measurements { get; set; } = [];
    public List<DeviceError> Errors { get; set; } = [];
}

public class Measurement
{
    public long Id { get; set; }
    public int DeviceId { get; set; }
    public DateTimeOffset Timestamp { get; set; }
    public double Value { get; set; }
}

public class DeviceError
{
    public int Id { get; set; }
    public int DeviceId { get; set; }
    public required string Code { get; set; }
    public required string Message { get; set; }
    public DateTimeOffset Timestamp { get; set; }
}
