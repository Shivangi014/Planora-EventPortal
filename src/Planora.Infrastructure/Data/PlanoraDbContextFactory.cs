
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace Planora.Infrastructure.Data;

public class PlanoraDbContextFactory
    : IDesignTimeDbContextFactory<PlanoraDbContext>
{
    public PlanoraDbContext CreateDbContext(string[] args)
    {
        var connectionString =
            Environment.GetEnvironmentVariable(
                "PLANORA_CONNECTION_STRING");

        if (string.IsNullOrWhiteSpace(connectionString))
        {
            throw new InvalidOperationException(
                "PLANORA_CONNECTION_STRING environment variable is not set.");
        }

        var optionsBuilder =
            new DbContextOptionsBuilder<PlanoraDbContext>();

        optionsBuilder.UseMySQL(connectionString);

        return new PlanoraDbContext(optionsBuilder.Options);
    }
}
