using Microsoft.EntityFrameworkCore;

namespace IotApi.Data;

public class IotDbContext(DbContextOptions<IotDbContext> options) : DbContext(options)
{
    public DbSet<Device> Devices => Set<Device>();
    public DbSet<Measurement> Measurements => Set<Measurement>();
    public DbSet<DeviceError> Errors => Set<DeviceError>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Device>().HasIndex(d => d.Name).IsUnique();
        modelBuilder.Entity<Device>().Property(d => d.Status).HasConversion<string>();
        modelBuilder.Entity<Measurement>().HasIndex(m => new { m.DeviceId, m.Timestamp });
        modelBuilder.Entity<DeviceError>().HasIndex(e => new { e.DeviceId, e.Timestamp });
    }
}
