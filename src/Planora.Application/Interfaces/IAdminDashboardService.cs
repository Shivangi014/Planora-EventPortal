
using Planora.Application.DTOs;

namespace Planora.Application.Interfaces;

public interface IAdminDashboardService
{
    Task<AdminDashboardDto> GetDashboardStatsAsync();
}

