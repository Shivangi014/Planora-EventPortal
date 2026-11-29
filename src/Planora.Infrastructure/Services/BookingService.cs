
using Microsoft.EntityFrameworkCore;
using Planora.Application.DTOs;
using Planora.Application.Interfaces;
using Planora.Domain.Entities;
using Planora.Domain.Enums;
using Planora.Infrastructure.Data;

namespace Planora.Infrastructure.Services;

public class BookingService : IBookingService
{
    private readonly PlanoraDbContext _context;

    public BookingService(PlanoraDbContext context)
    {
        _context = context;
    }

    public async Task<BookingResponseDto> CreateBookingAsync(
        CreateBookingDto dto,
        string participantId)
    {
        await using var transaction =
          await _context.Database.BeginTransactionAsync(
            System.Data.IsolationLevel.Serializable);

        var eventItem = await _context.Events
            .FirstOrDefaultAsync(e => e.Id == dto.EventId);

        if (eventItem == null ||
            eventItem.Status != EventStatus.Published)
        {
            throw new ArgumentException(
                "Event not found or is not available for booking.");
        }

        var existingBooking = await _context.Bookings
            .AnyAsync(b =>
                b.EventId == dto.EventId &&
                b.ParticipantId == participantId &&
                (b.Status == BookingStatus.Confirmed ||
                 b.Status == BookingStatus.Waitlisted));

        if (existingBooking)
        {
            throw new ArgumentException(
                "You already have an active booking for this event.");
        }

        var status = BookingStatus.Waitlisted;

        if (eventItem.AvailableSeats > 0)
        {
            eventItem.AvailableSeats--;
            status = BookingStatus.Confirmed;
        }

        var booking = new Booking
        {
            EventId = dto.EventId,
            ParticipantId = participantId,
            BookingDate = DateTime.UtcNow,
            Status = status,
            BookingReference = "PLN-" +
                Guid.NewGuid().ToString("N")[..10].ToUpperInvariant()
        };

        _context.Bookings.Add(booking);

        await _context.SaveChangesAsync();
        await transaction.CommitAsync();

        return await MapToResponseAsync(booking);
    }

    public async Task<List<BookingResponseDto>> GetMyBookingsAsync(
        string participantId)
    {
        return await _context.Bookings
            .Where(b => b.ParticipantId == participantId)
            .Join(
                _context.Events,
                booking => booking.EventId,
                eventItem => eventItem.Id,
                (booking, eventItem) => new BookingResponseDto
                {
                    Id = booking.Id,
                    EventId = booking.EventId,
                    EventTitle = eventItem.Title,
                    ParticipantId = booking.ParticipantId,
                    BookingReference = booking.BookingReference,
                    BookingDate = booking.BookingDate,
                    Status = booking.Status
                })
            .OrderByDescending(b => b.BookingDate)
            .ToListAsync();
    }

    
    public async Task<bool> CancelBookingAsync(
    int bookingId,
    string participantId)
    {
      await using var transaction =
        await _context.Database.BeginTransactionAsync();

      var booking = await _context.Bookings
        .FirstOrDefaultAsync(b =>
            b.Id == bookingId &&
            b.ParticipantId == participantId);

      if (booking == null ||
        booking.Status != BookingStatus.Confirmed)
      {
        return false;
      }

      var eventItem = await _context.Events
        .FirstOrDefaultAsync(e => e.Id == booking.EventId);

      if (eventItem == null)
        return false;

      booking.Status = BookingStatus.Cancelled;

    // Find the earliest waitlisted participant.
      var nextBooking = await _context.Bookings
        .Where(b =>
            b.EventId == booking.EventId &&
            b.Status == BookingStatus.Waitlisted)
        .OrderBy(b => b.BookingDate)
        .ThenBy(b => b.Id)
        .FirstOrDefaultAsync();

      if (nextBooking != null)
      {
         // Transfer the reserved seat to the next participant.
        nextBooking.Status = BookingStatus.Confirmed;
      }
      else if (eventItem.AvailableSeats < eventItem.Capacity)
      {
        eventItem.AvailableSeats++;
      }

      await _context.SaveChangesAsync();
      await transaction.CommitAsync();

      return true;
    }


    private async Task<BookingResponseDto> MapToResponseAsync(
        Booking booking)
    {
        var eventTitle = await _context.Events
            .Where(e => e.Id == booking.EventId)
            .Select(e => e.Title)
            .FirstAsync();

        return new BookingResponseDto
        {
            Id = booking.Id,
            EventId = booking.EventId,
            EventTitle = eventTitle,
            ParticipantId = booking.ParticipantId,
            BookingReference = booking.BookingReference,
            BookingDate = booking.BookingDate,
            Status = booking.Status
        };
    }
}
