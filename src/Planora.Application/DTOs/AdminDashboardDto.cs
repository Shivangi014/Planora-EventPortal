
namespace Planora.Application.DTOs;

public class AdminDashboardDto
{
    public int TotalUsers { get; set; }

    public int TotalEvents { get; set; }

    public int PublishedEvents { get; set; }

    public int CancelledEvents { get; set; }

    public int TotalBookings { get; set; }

    public int ConfirmedBookings { get; set; }

    public int CancelledBookings { get; set; }

    public int WaitlistedBookings { get; set; }
}
