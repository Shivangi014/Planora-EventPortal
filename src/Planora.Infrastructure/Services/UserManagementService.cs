
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Planora.Application.DTOs;
using Planora.Application.Interfaces;
using Planora.Infrastructure.Identity;

namespace Planora.Infrastructure.Services;

public class UserManagementService : IUserManagementService
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly RoleManager<IdentityRole> _roleManager;

    public UserManagementService(
        UserManager<ApplicationUser> userManager,
        RoleManager<IdentityRole> roleManager)
    {
        _userManager = userManager;
        _roleManager = roleManager;
    }

    public async Task<List<UserResponseDto>> GetAllUsersAsync()
    {
        var users = await _userManager.Users.ToListAsync();

        var result = new List<UserResponseDto>();

        foreach (var user in users)
        {
            var roles = await _userManager.GetRolesAsync(user);

            result.Add(new UserResponseDto
            {
                Id = user.Id,
                FullName = user.FullName,
                Email = user.Email ?? string.Empty,
                Roles = roles
            });
        }

        return result;
    }

    public async Task<UserResponseDto?> GetUserByIdAsync(string userId)
    {
        var user = await _userManager.FindByIdAsync(userId);

        if (user == null)
            return null;

        var roles = await _userManager.GetRolesAsync(user);

        return new UserResponseDto
        {
            Id = user.Id,
            FullName = user.FullName,
            Email = user.Email ?? string.Empty,
            Roles = roles
        };
    }

    public async Task<bool> AssignRoleAsync(
        string userId, string role)
    {
        var user = await _userManager.FindByIdAsync(userId);

        if (user == null ||
            !await _roleManager.RoleExistsAsync(role))
            return false;

        if (await _userManager.IsInRoleAsync(user, role))
            return true;

        var result = await _userManager.AddToRoleAsync(user, role);

        return result.Succeeded;
    }

    
    public async Task<bool> RemoveRoleAsync(
      string userId, string role)
    {
     var user = await _userManager.FindByIdAsync(userId);

     if (user == null ||
        !await _roleManager.RoleExistsAsync(role))
        return false;

     if (!await _userManager.IsInRoleAsync(user, role))
        return true;

     // Prevent removal of the last SuperAdmin.
     if (role == "SuperAdmin")
     {
        var superAdmins = await _userManager
            .GetUsersInRoleAsync("SuperAdmin");

        if (superAdmins.Count <= 1)
            return false;
     }

     var result = await _userManager.RemoveFromRoleAsync(
        user, role);

     return result.Succeeded;
    }

}
