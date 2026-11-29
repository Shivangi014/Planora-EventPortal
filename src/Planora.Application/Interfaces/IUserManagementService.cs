
using Planora.Application.DTOs;

namespace Planora.Application.Interfaces;

public interface IUserManagementService
{
    Task<List<UserResponseDto>> GetAllUsersAsync();

    Task<UserResponseDto?> GetUserByIdAsync(string userId);

    Task<bool> AssignRoleAsync(string userId, string role);

    Task<bool> RemoveRoleAsync(string userId, string role);
}
