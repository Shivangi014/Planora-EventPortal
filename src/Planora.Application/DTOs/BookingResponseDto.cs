
using Planora.Domain.Enums;

namespace Planora.Application.DTOs;

public class BookingResponseDto
{
    public int Id { get; set; }

    public int EventId { get; set; }

    public string EventTitle { get; set; } = string.Empty;

    public string ParticipantId { get; set; } = string.Empty;

    public string BookingReference { get; set; } = string.Empty;

    public DateTime BookingDate { get; set; }

    public BookingStatus Status { get; set; }
}
