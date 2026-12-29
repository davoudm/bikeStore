using BikeStore.Api.Auth;
using BikeStore.Api.Data;
using BikeStore.Api.Dtos;
using BikeStore.Api.Models;
using BikeStore.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BikeStore.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class OrdersController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly IConfiguration _config;
    public OrdersController(AppDbContext db, IConfiguration config) { _db = db; _config = config; }

    [HttpPost("checkout")]
    public async Task<ActionResult<PaymentStartResponse>> Checkout(CheckoutRequest req)
    {
        var userId = JwtHelper.GetUserId(User);
        if (userId == null) return Unauthorized();
        var user = await _db.Users.FindAsync(userId.Value);
        if (user == null) return Unauthorized();

        if (req.Items == null || req.Items.Count == 0) return BadRequest(new ApiMessage("سبد خرید خالی است."));
        if (string.IsNullOrWhiteSpace(req.RecipientName) || string.IsNullOrWhiteSpace(req.Phone) || string.IsNullOrWhiteSpace(req.Address))
            return BadRequest(new ApiMessage("نام گیرنده، تلفن و آدرس الزامی است."));

        var productIds = req.Items.Select(i => i.ProductId).Distinct().ToList();
        var products = await _db.Products.Where(p => productIds.Contains(p.Id) && p.IsActive).ToDictionaryAsync(p => p.Id);
        if (products.Count != productIds.Count) return BadRequest(new ApiMessage("برخی محصولات نامعتبر یا غیرفعال هستند."));

        var order = new Order
        {
            OrderNumber = GenerateOrderNumber(),
            UserId = user.Id,
            Status = OrderStatus.PendingPayment,
            RecipientName = req.RecipientName.Trim(),
            Phone = req.Phone.Trim(),
            Address = req.Address.Trim(),
            City = req.City?.Trim(),
            PostalCode = req.PostalCode?.Trim(),
            Notes = req.Notes?.Trim(),
            CreatedAt = DateTime.UtcNow
        };

        decimal subtotal = 0;
        foreach (var item in req.Items)
        {
            if (item.Quantity <= 0) return BadRequest(new ApiMessage("تعداد نامعتبر است."));
            if (!products.TryGetValue(item.ProductId, out var product)) return BadRequest(new ApiMessage("محصول یافت نشد."));
            if (product.Stock < item.Quantity) return BadRequest(new ApiMessage($"موجودی محصول '{product.Name}' کافی نیست."));

            var unitPrice = product.DiscountPrice.HasValue && product.DiscountPrice.Value > 0 && product.DiscountPrice.Value < product.Price
                ? product.DiscountPrice.Value : product.Price;
            var line = unitPrice * item.Quantity;
            subtotal += line;
            order.Items.Add(new OrderItem
            {
                ProductId = product.Id,
                ProductName = product.Name,
                UnitPrice = unitPrice,
                Quantity = item.Quantity,
                LineTotal = line
            });
        }

        order.Subtotal = subtotal;
        order.ShippingCost = subtotal >= 30_000_000 ? 0 : 450_000; // ارسال رایگان برای خریدهای بزرگ
        order.Total = order.Subtotal + order.ShippingCost;

        var authority = Guid.NewGuid().ToString("N");
        var payment = new Payment
        {
            Order = order,
            Amount = order.Total,
            Status = PaymentStatus.Pending,
            Method = string.IsNullOrWhiteSpace(req.PaymentMethod) ? "Gateway" : req.PaymentMethod.Trim(),
            Gateway = "Simulated",
            Authority = authority,
            CreatedAt = DateTime.UtcNow
        };
        order.Payment = payment;

        _db.Orders.Add(order);
        await _db.SaveChangesAsync();

        var callbackBase = string.IsNullOrWhiteSpace(req.CallbackUrl)
            ? (_config["Payment:CallbackBaseUrl"] ?? "http://localhost:4200/payment-result")
            : req.CallbackUrl;

        var paymentUrl = $"/api/payments/mock-gateway/{authority}?callback={Uri.EscapeDataString(callbackBase)}";

        return Ok(new PaymentStartResponse(order.Id, order.OrderNumber, authority, paymentUrl, order.Total));
    }

    [HttpGet("my")]
    public async Task<ActionResult<List<OrderDto>>> MyOrders()
    {
        var userId = JwtHelper.GetUserId(User);
        if (userId == null) return Unauthorized();
        var orders = await _db.Orders
            .Include(o => o.Items).ThenInclude(i => i.Product)
            .Include(o => o.Payment)
            .Include(o => o.User)
            .Where(o => o.UserId == userId.Value)
            .OrderByDescending(o => o.CreatedAt)
            .ToListAsync();
        return Ok(orders.Select(o => o.ToDto()).ToList());
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<OrderDto>> GetById(int id)
    {
        var userId = JwtHelper.GetUserId(User);
        if (userId == null) return Unauthorized();
        var isAdmin = User.IsInRole("Admin");

        var order = await _db.Orders
            .Include(o => o.Items).ThenInclude(i => i.Product)
            .Include(o => o.Payment)
            .Include(o => o.User)
            .FirstOrDefaultAsync(o => o.Id == id);

        if (order == null) return NotFound();
        if (!isAdmin && order.UserId != userId.Value) return Forbid();
        return Ok(order.ToDto());
    }

    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<PagedResult<OrderDto>>> GetAll([FromQuery] string? status, [FromQuery] string? q, [FromQuery] int page = 1, [FromQuery] int pageSize = 20)
    {
        page = Math.Max(1, page);
        pageSize = Math.Clamp(pageSize, 1, 100);
        var query = _db.Orders
            .Include(o => o.Items).ThenInclude(i => i.Product)
            .Include(o => o.Payment)
            .Include(o => o.User)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(status) && Enum.TryParse<OrderStatus>(status, true, out var st))
            query = query.Where(o => o.Status == st);
        if (!string.IsNullOrWhiteSpace(q))
        {
            var term = q.Trim().ToLower();
            query = query.Where(o => o.OrderNumber.ToLower().Contains(term) || o.RecipientName.ToLower().Contains(term) || o.Phone.Contains(term) || (o.User != null && o.User.Email.ToLower().Contains(term)));
        }

        query = query.OrderByDescending(o => o.CreatedAt);
        var total = await query.CountAsync();
        var items = await query.Skip((page - 1) * pageSize).Take(pageSize).ToListAsync();
        return Ok(new PagedResult<OrderDto>(items.Select(o => o.ToDto()).ToList(), total, page, pageSize));
    }

    [HttpPatch("{id:int}/status")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<OrderDto>> UpdateStatus(int id, OrderStatusUpdateRequest req)
    {
        var order = await _db.Orders.Include(o => o.Items).ThenInclude(i => i.Product).Include(o => o.Payment).Include(o => o.User).FirstOrDefaultAsync(o => o.Id == id);
        if (order == null) return NotFound();
        if (!Enum.TryParse<OrderStatus>(req.Status, true, out var newStatus)) return BadRequest(new ApiMessage("وضعیت نامعتبر است."));

        // basic transition rules
        if (order.Status == OrderStatus.Delivered && newStatus != OrderStatus.Delivered)
            return BadRequest(new ApiMessage("سفارش تحویل‌شده قابل تغییر نیست."));
        if (order.Status == OrderStatus.Cancelled && newStatus != OrderStatus.Cancelled)
            return BadRequest(new ApiMessage("سفارش لغوشده قابل تغییر نیست."));

        order.Status = newStatus;
        if (!string.IsNullOrWhiteSpace(req.TrackingCode)) order.TrackingCode = req.TrackingCode.Trim();
        if (req.AdminNote != null) order.AdminNote = req.AdminNote.Trim();

        if (newStatus == OrderStatus.Shipped) order.ShippedAt = DateTime.UtcNow;
        if (newStatus == OrderStatus.Delivered) order.DeliveredAt = DateTime.UtcNow;
        if (newStatus == OrderStatus.Cancelled)
        {
            // restore stock if it was previously paid/deducted
            if (order.Payment?.Status == PaymentStatus.Paid)
            {
                await RestoreStockAsync(order);
                if (order.Payment != null) order.Payment.Status = PaymentStatus.Refunded;
            }
        }

        await _db.SaveChangesAsync();
        return Ok(order.ToDto());
    }

    private static string GenerateOrderNumber()
    {
        return $"BS-{DateTime.UtcNow:yyyyMMddHHmmss}-{Random.Shared.Next(1000, 9999)}";
    }

    private async Task RestoreStockAsync(Order order)
    {
        var productIds = order.Items.Select(i => i.ProductId).ToList();
        var products = await _db.Products.Where(p => productIds.Contains(p.Id)).ToDictionaryAsync(p => p.Id);
        foreach (var item in order.Items)
        {
            if (products.TryGetValue(item.ProductId, out var p)) p.Stock += item.Quantity;
        }
    }
}
