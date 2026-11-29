
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using Planora.Application.DTOs;
using Planora.Application.Interfaces;

namespace Planora.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EventsController : ControllerBase
{
    private readonly IEventService _eventService;

    public EventsController(IEventService eventService)
    {
        _eventService = eventService;
    }

    // GET: api/Events
    [HttpGet]
    [AllowAnonymous]
    public async Task<IActionResult> GetAllEvents()
    {
        var events = await _eventService.GetAllEventsAsync();
        return Ok(events);
    }

    // GET: api/Events/5
    [HttpGet("{id}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetEventById(int id)
    {
        var eventItem = await _eventService.GetEventByIdAsync(id);

        if (eventItem == null)
            return NotFound(new { message = "Event not found." });

        return Ok(eventItem);
    }

    // POST: api/Events
    [HttpPost]
    [Authorize(Roles = "EventOrganiser")]
    public async Task<IActionResult> CreateEvent(CreateEventDto dto)
    {
        var organiserId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (organiserId == null)
            return Unauthorized();

        try
        {
            var createdEvent = await _eventService.CreateEventAsync(
                dto, organiserId);

            return CreatedAtAction(
                nameof(GetEventById),
                new { id = createdEvent.Id },
                createdEvent);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    // PUT: api/Events/5
    [HttpPut("{id}")]
    [Authorize(Roles = "EventOrganiser")]
    public async Task<IActionResult> UpdateEvent(
        int id, UpdateEventDto dto)
    {
        var organiserId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (organiserId == null)
            return Unauthorized();

        try
        {
            var updatedEvent = await _eventService.UpdateEventAsync(
                id, dto, organiserId);

            if (updatedEvent == null)
                return NotFound(new
                {
                    message = "Event not found or you cannot update this event."
                });

            return Ok(updatedEvent);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    // PATCH: api/Events/5/publish
    [HttpPatch("{id}/publish")]
    [Authorize(Roles = "EventOrganiser")]
    public async Task<IActionResult> PublishEvent(int id)
    {
        var organiserId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (organiserId == null)
            return Unauthorized();

        var result = await _eventService.PublishEventAsync(id, organiserId);

        if (!result)
            return BadRequest(new
            {
                message = "Event could not be published."
            });

        return Ok(new { message = "Event published successfully." });
    }

    // PATCH: api/Events/5/cancel
    [HttpPatch("{id}/cancel")]
    [Authorize(Roles = "EventOrganiser")]
    public async Task<IActionResult> CancelEvent(int id)
    {
        var organiserId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (organiserId == null)
            return Unauthorized();

        var result = await _eventService.CancelEventAsync(id, organiserId);

        if (!result)
            return BadRequest(new
            {
                message = "Event could not be cancelled."
            });

        return Ok(new { message = "Event cancelled successfully." });
    }
}
