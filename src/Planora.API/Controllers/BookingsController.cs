
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using Planora.Application.DTOs;
using Planora.Application.Interfaces;

namespace Planora.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Participant")]
public class BookingsController : ControllerBase
{
    private readonly IBookingService _bookingService;

    public BookingsController(IBookingService bookingService)
    {
        _bookingService = bookingService;
    }

    // POST: api/Bookings
    [HttpPost]
    public async Task<IActionResult> CreateBooking(CreateBookingDto dto)
    {
        var participantId =
            User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (participantId == null)
            return Unauthorized();

        try
        {
            var booking = await _bookingService.CreateBookingAsync(
                dto, participantId);

            return Ok(booking);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    // GET: api/Bookings/my-bookings
    [HttpGet("my-bookings")]
    public async Task<IActionResult> GetMyBookings()
    {
        var participantId =
            User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (participantId == null)
            return Unauthorized();

        var bookings = await _bookingService.GetMyBookingsAsync(
            participantId);

        return Ok(bookings);
    }

    // PATCH: api/Bookings/5/cancel
    [HttpPatch("{bookingId}/cancel")]
    public async Task<IActionResult> CancelBooking(int bookingId)
    {
        var participantId =
            User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (participantId == null)
            return Unauthorized();

        var result = await _bookingService.CancelBookingAsync(
            bookingId, participantId);

        if (!result)
            return BadRequest(new
            {
                message = "Booking could not be cancelled."
            });

        return Ok(new
        {
            message = "Booking cancelled successfully."
        });
    }
}

