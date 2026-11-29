
using Planora.Application.DTOs;

namespace Planora.Application.Interfaces;

public interface IEventService
{
    Task<EventResponseDto> CreateEventAsync(
        CreateEventDto dto,
        string organiserId
    );

    Task<List<EventResponseDto>> GetAllEventsAsync();

    Task<EventResponseDto?> GetEventByIdAsync(int id);

    Task<EventResponseDto?> UpdateEventAsync(
        int id,
        UpdateEventDto dto,
        string organiserId
    );

    Task<bool> PublishEventAsync(int id, string organiserId);

    Task<bool> CancelEventAsync(int id, string organiserId);
}
