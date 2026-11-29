
using Microsoft.EntityFrameworkCore;
using Planora.Application.DTOs;
using Planora.Application.Interfaces;
using Planora.Domain.Entities;
using Planora.Domain.Enums;
using Planora.Infrastructure.Data;

namespace Planora.Infrastructure.Services;

public class EventService : IEventService
{
    private readonly PlanoraDbContext _context;

    public EventService(PlanoraDbContext context)
    {
        _context = context;
    }

    public async Task<EventResponseDto> CreateEventAsync(
        CreateEventDto dto,
        string organiserId)
    {
        if (dto.StartDate >= dto.EndDate)
            throw new ArgumentException("End date must be after start date.");

        var newEvent = new Event
        {
            Title = dto.Title,
            Description = dto.Description,
            Category = dto.Category,
            Venue = dto.Venue,
            StartDate = dto.StartDate,
            EndDate = dto.EndDate,
            Capacity = dto.Capacity,
            AvailableSeats = dto.Capacity,
            TicketPrice = dto.TicketPrice,
            Status = EventStatus.Draft,
            OrganiserId = organiserId,
            CreatedAt = DateTime.UtcNow
        };

        _context.Events.Add(newEvent);
        await _context.SaveChangesAsync();

        return MapToResponse(newEvent);
    }

    public async Task<List<EventResponseDto>> GetAllEventsAsync()
    {
        var events = await _context.Events
            .Where(e => e.Status == EventStatus.Published)
            .ToListAsync();

        return events.Select(MapToResponse).ToList();
    }

    public async Task<EventResponseDto?> GetEventByIdAsync(int id)
    {
        var eventItem = await _context.Events
            .FirstOrDefaultAsync(e =>
                e.Id == id &&
                e.Status == EventStatus.Published);

        return eventItem == null ? null : MapToResponse(eventItem);
    }

    public async Task<EventResponseDto?> UpdateEventAsync(
        int id,
        UpdateEventDto dto,
        string organiserId)
    {
        var eventItem = await _context.Events.FindAsync(id);

        if (eventItem == null ||
            eventItem.OrganiserId != organiserId ||
            eventItem.Status != EventStatus.Draft)
            return null;

        if (dto.StartDate >= dto.EndDate)
            throw new ArgumentException("End date must be after start date.");

        int bookedSeats = eventItem.Capacity - eventItem.AvailableSeats;

        if (dto.Capacity < bookedSeats)
            throw new ArgumentException(
                "Capacity cannot be less than the number of booked seats.");

        eventItem.Title = dto.Title;
        eventItem.Description = dto.Description;
        eventItem.Category = dto.Category;
        eventItem.Venue = dto.Venue;
        eventItem.StartDate = dto.StartDate;
        eventItem.EndDate = dto.EndDate;
        eventItem.Capacity = dto.Capacity;
        eventItem.AvailableSeats = dto.Capacity - bookedSeats;
        eventItem.TicketPrice = dto.TicketPrice;

        await _context.SaveChangesAsync();

        return MapToResponse(eventItem);
    }

    public async Task<bool> PublishEventAsync(
        int id,
        string organiserId)
    {
        var eventItem = await _context.Events.FindAsync(id);

        if (eventItem == null ||
            eventItem.OrganiserId != organiserId ||
            eventItem.Status != EventStatus.Draft)
            return false;

        eventItem.Status = EventStatus.Published;

        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<bool> CancelEventAsync(
        int id,
        string organiserId)
    {
        var eventItem = await _context.Events.FindAsync(id);

        if (eventItem == null ||
            eventItem.OrganiserId != organiserId ||
            eventItem.Status == EventStatus.Cancelled)
            return false;

        eventItem.Status = EventStatus.Cancelled;

        await _context.SaveChangesAsync();

        return true;
    }

    private static EventResponseDto MapToResponse(Event eventItem)
    {
        return new EventResponseDto
        {
            Id = eventItem.Id,
            Title = eventItem.Title,
            Description = eventItem.Description,
            Category = eventItem.Category,
            Venue = eventItem.Venue,
            StartDate = eventItem.StartDate,
            EndDate = eventItem.EndDate,
            Capacity = eventItem.Capacity,
            AvailableSeats = eventItem.AvailableSeats,
            TicketPrice = eventItem.TicketPrice,
            Status = eventItem.Status,
            OrganiserId = eventItem.OrganiserId,
            CreatedAt = eventItem.CreatedAt
        };
    }
}
