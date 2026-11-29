using Planora.Domain.Enums;
namespace Planora.Domain.Entities;

public class Event
{
    public int Id { get; set; }

    public string Title { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public string Category { get; set; } = string.Empty;

    public string Venue { get; set; } = string.Empty;

    public DateTime StartDate { get; set; }

    public DateTime EndDate { get; set; }

    public int Capacity { get; set; }

    public int AvailableSeats { get; set; }

    public decimal TicketPrice { get; set; }

    public EventStatus Status { get; set; } = EventStatus.Draft;

    public string OrganiserId { get; set; } = string.Empty;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
