
using Planora.Domain.Enums;

namespace Planora.Domain.Entities;

public class Booking
{
    public int Id { get; set; }

    public int EventId { get; set; }

    public string ParticipantId { get; set; } = string.Empty;

    public DateTime BookingDate { get; set; } = DateTime.UtcNow;

    public BookingStatus Status { get; set; } = BookingStatus.Confirmed;

    public string BookingReference { get; set; } = string.Empty;
}
