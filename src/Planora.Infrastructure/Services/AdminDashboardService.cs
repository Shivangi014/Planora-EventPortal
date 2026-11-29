
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Planora.Application.DTOs;
using Planora.Application.Interfaces;
using Planora.Domain.Enums;
using Planora.Infrastructure.Data;
using Planora.Infrastructure.Identity;

namespace Planora.Infrastructure.Services;

public class AdminDashboardService : IAdminDashboardService
{
    private readonly PlanoraDbContext _context;
    private readonly UserManager<ApplicationUser> _userManager;

    public AdminDashboardService(
        PlanoraDbContext context,
        UserManager<ApplicationUser> userManager)
    {
        _context = context;
        _userManager = userManager;
    }

    public async Task<AdminDashboardDto> GetDashboardStatsAsync()
    {
        return new AdminDashboardDto
        {
            TotalUsers = await _userManager.Users.CountAsync(),

            TotalEvents = await _context.Events.CountAsync(),

            PublishedEvents = await _context.Events.CountAsync(
                e => e.Status == EventStatus.Published),

            CancelledEvents = await _context.Events.CountAsync(
                e => e.Status == EventStatus.Cancelled),

            TotalBookings = await _context.Bookings.CountAsync(),

            ConfirmedBookings = await _context.Bookings.CountAsync(
                b => b.Status == BookingStatus.Confirmed),

            CancelledBookings = await _context.Bookings.CountAsync(
                b => b.Status == BookingStatus.Cancelled),

            WaitlistedBookings = await _context.Bookings.CountAsync(
                b => b.Status == BookingStatus.Waitlisted)
        };
    }
}
