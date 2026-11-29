
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Planora.Infrastructure.Identity;
using Planora.Domain.Entities;
using Planora.Domain.Enums;

namespace Planora.Infrastructure.Data;

public class PlanoraDbContext : IdentityDbContext<ApplicationUser>
{
    public DbSet<Event> Events => Set<Event>();
    public DbSet<Booking> Bookings => Set<Booking>();

    public PlanoraDbContext(
        DbContextOptions<PlanoraDbContext> options)
        : base(options)
    {
    }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<Booking>()
            .HasIndex(b => new { b.EventId, b.ParticipantId, b.Status })
            .HasDatabaseName("IX_Booking_Event_Participant_Status");

        builder.Entity<Booking>()
            .HasIndex(b => b.BookingReference)
            .IsUnique();
    }
}
