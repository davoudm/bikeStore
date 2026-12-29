using BikeStore.Api.Data;
using BikeStore.Api.Dtos;
using BikeStore.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BikeStore.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Admin")]
public class AdminController : ControllerBase
{
    private readonly AppDbContext _db;
    public AdminController(AppDbContext db) { _db = db; }

    [HttpGet("dashboard")]
    public async Task<ActionResult<DashboardStatsDto>> Dashboard()
    {
        var totalOrders = await _db.Orders.CountAsync();
        var pendingOrders = await _db.Orders.CountAsync(o => o.Status == OrderStatus.PendingPayment);
        var processingOrders = await _db.Orders.CountAsync(o => o.Status == OrderStatus.Paid || o.Status == OrderStatus.Processing);
        var shippedOrders = await _db.Orders.CountAsync(o => o.Status == OrderStatus.Shipped);
        var deliveredOrders = await _db.Orders.CountAsync(o => o.Status == OrderStatus.Delivered);
        var paidAmounts = await _db.Payments.Where(p => p.Status == PaymentStatus.Paid).Select(p => p.Amount).ToListAsync();
        var totalRevenue = paidAmounts.Sum();
        var totalProducts = await _db.Products.CountAsync();
        var totalCustomers = await _db.Users.CountAsync(u => u.Role == UserRole.Customer);
        var lowStockProducts = await _db.Products.CountAsync(p => p.IsActive && p.Stock <= 3);

        var recent = await _db.Orders.Include(o => o.User)
            .OrderByDescending(o => o.CreatedAt)
            .Take(8)
            .Select(o => new RecentOrderDto(o.Id, o.OrderNumber, o.User != null ? o.User.FullName : o.RecipientName, o.Total, o.Status.ToString(), o.CreatedAt))
            .ToListAsync();

        return Ok(new DashboardStatsDto(totalOrders, pendingOrders, processingOrders, shippedOrders, deliveredOrders, totalRevenue, totalProducts, totalCustomers, lowStockProducts, recent));
    }

    [HttpGet("users")]
    public async Task<ActionResult<List<object>>> Users()
    {
        var users = await _db.Users
            .OrderByDescending(u => u.CreatedAt)
            .Select(u => new { u.Id, u.FullName, u.Email, u.Phone, Role = u.Role.ToString(), u.CreatedAt, OrdersCount = u.Orders.Count })
            .ToListAsync();
        return Ok(users);
    }
}
