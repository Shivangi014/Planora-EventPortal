
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Planora.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthorizationController : ControllerBase
{
    [HttpGet("profile")]
    [Authorize]
    public IActionResult GetProfile()
    {
        return Ok(new
        {
            message = "You are authenticated!",
            user = User.Identity?.Name,
            roles = User.Claims
                .Where(c => c.Type ==
                    System.Security.Claims.ClaimTypes.Role)
                .Select(c => c.Value)
        });
    }

    [HttpGet("participant")]
    [Authorize(Roles = "Participant")]
    public IActionResult ParticipantAccess()
    {
        return Ok(new
        {
            message = "Participant access granted!"
        });
    }

    [HttpGet("organiser")]
    [Authorize(Roles = "EventOrganiser")]
    public IActionResult OrganiserAccess()
    {
        return Ok(new
        {
            message = "Event Organiser access granted!"
        });
    }

    [HttpGet("admin")]
    [Authorize(Roles = "SuperAdmin")]
    public IActionResult AdminAccess()
    {
        return Ok(new
        {
            message = "Super Admin access granted!"
        });
    }
}
