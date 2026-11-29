
using Planora.Application.DTOs;

namespace Planora.Application.Interfaces;

public interface IBookingService
{
    Task<BookingResponseDto> CreateBookingAsync(
        CreateBookingDto dto,
        string participantId
    );

    Task<List<BookingResponseDto>> GetMyBookingsAsync(
        string participantId
    );

    Task<bool> CancelBookingAsync(
        int bookingId,
        string participantId
    );
}
