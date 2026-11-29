
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Planora.Infrastructure.Data;
using Microsoft.AspNetCore.Authorization;

namespace Planora.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "SuperAdmin")]
public class DatabaseController : ControllerBase
{
    private readonly PlanoraDbContext _context;

    public DatabaseController(PlanoraDbContext context)
    {
        _context = context;
    }

    [HttpGet("test")]
    public async Task<IActionResult> TestConnection()
    {
        var canConnect = await _context.Database.CanConnectAsync();

        if (canConnect)
        {
            return Ok(new
            {
                message = "Planora successfully connected to MySQL!",
                database = "planora_db",
                status = "Connected"
            });
        }

        return StatusCode(500, new
        {
            message = "Unable to connect to MySQL.",
            status = "Disconnected"
        });
    }
}
