
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Planora.Application.Interfaces;

namespace Planora.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "SuperAdmin")]
public class AdminController : ControllerBase
{
    private readonly IUserManagementService _userService;
    private readonly IAdminDashboardService _dashboardService;

    public AdminController(
       IUserManagementService userService,
       IAdminDashboardService dashboardService)
    {
      _userService = userService;
      _dashboardService = dashboardService;
    }
    
    // GET: api/Admin/dashboard
    [HttpGet("dashboard")]
    public async Task<IActionResult> GetDashboard()
    {
      var stats = await _dashboardService.GetDashboardStatsAsync();

      return Ok(stats);
    }
    // GET: api/Admin/users
    [HttpGet("users")]
    public async Task<IActionResult> GetAllUsers()
    {
        var users = await _userService.GetAllUsersAsync();
        return Ok(users);
    }

    // GET: api/Admin/users/{userId}
    [HttpGet("users/{userId}")]
    public async Task<IActionResult> GetUserById(string userId)
    {
        var user = await _userService.GetUserByIdAsync(userId);

        if (user == null)
            return NotFound(new { message = "User not found." });

        return Ok(user);
    }

    // POST: api/Admin/users/{userId}/roles/{role}
    [HttpPost("users/{userId}/roles/{role}")]
    public async Task<IActionResult> AssignRole(
        string userId, string role)
    {
        var result = await _userService.AssignRoleAsync(userId, role);

        if (!result)
            return BadRequest(new
            {
                message = "Role could not be assigned."
            });

        return Ok(new { message = "Role assigned successfully." });
    }

    // DELETE: api/Admin/users/{userId}/roles/{role}
    [HttpDelete("users/{userId}/roles/{role}")]
    public async Task<IActionResult> RemoveRole(
        string userId, string role)
    {
        var result = await _userService.RemoveRoleAsync(userId, role);

        if (!result)
            return BadRequest(new
            {
                message = "Role could not be removed."
            });

        return Ok(new { message = "Role removed successfully." });
    }
}
