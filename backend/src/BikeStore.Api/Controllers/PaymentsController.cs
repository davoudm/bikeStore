using BikeStore.Api.Data;
using BikeStore.Api.Dtos;
using BikeStore.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Text;

namespace BikeStore.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PaymentsController : ControllerBase
{
    private readonly AppDbContext _db;
    public PaymentsController(AppDbContext db) { _db = db; }

    [HttpGet("mock-gateway/{authority}")]
    [AllowAnonymous]
    public async Task<ContentResult> MockGateway(string authority, [FromQuery] string? callback)
    {
        var payment = await _db.Payments.Include(p => p.Order).FirstOrDefaultAsync(p => p.Authority == authority);
        if (payment == null || payment.Order == null)
            return Content(HtmlPage("پرداخت", "<h2>تراکنش یافت نشد</h2>", ""), "text/html", Encoding.UTF8);

        var safeCallback = string.IsNullOrWhiteSpace(callback) ? "http://localhost:4200/payment-result" : callback;
        var okUrl = $"{safeCallback}{(safeCallback.Contains('?') ? "&" : "?")}authority={Uri.EscapeDataString(authority)}&status=OK";
        var failUrl = $"{safeCallback}{(safeCallback.Contains('?') ? "&" : "?")}authority={Uri.EscapeDataString(authority)}&status=NOK";
        var amount = payment.Amount.ToString("N0");
        var orderNo = System.Net.WebUtility.HtmlEncode(payment.Order.OrderNumber);

        var body = $@"
<div class='card'>
  <div class='brand'>BikeStore</div>
  <h1>درگاه پرداخت شبیه‌سازی‌شده</h1>
  <p class='muted'>این یک درگاه تستی برای demo پروژه است.</p>
  <div class='info'>
    <div><span>شماره سفارش</span><strong>{orderNo}</strong></div>
    <div><span>مبلغ قابل پرداخت</span><strong>{amount} تومان</strong></div>
  </div>
  <div class='actions'>
    <a class='btn success' href='{System.Net.WebUtility.HtmlEncode(okUrl)}'>پرداخت موفق</a>
    <a class='btn danger' href='{System.Net.WebUtility.HtmlEncode(failUrl)}'>انصراف / پرداخت ناموفق</a>
  </div>
</div>";
        return Content(HtmlPage("درگاه پرداخت", body, ""), "text/html", Encoding.UTF8);
    }

    [HttpPost("verify")]
    [Authorize]
    public async Task<ActionResult<PaymentVerifyResponse>> Verify(PaymentVerifyRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Authority))
            return BadRequest(new ApiMessage("Authority الزامی است."));

        var payment = await _db.Payments
            .Include(p => p.Order)
            .ThenInclude(o => o!.Items)
            .FirstOrDefaultAsync(p => p.Authority == req.Authority);

        if (payment == null || payment.Order == null)
            return NotFound(new ApiMessage("تراکنش یافت نشد."));

        // Only owner or admin
        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
        var isAdmin = User.IsInRole("Admin");
        if (!isAdmin && (!int.TryParse(userIdClaim, out var uid) || payment.Order.UserId != uid))
            return Forbid();

        if (payment.Status == PaymentStatus.Paid)
        {
            return Ok(new PaymentVerifyResponse(true, "پرداخت قبلاً تایید شده است.", payment.RefId, payment.Order.OrderNumber, payment.Order.Status.ToString()));
        }

        if (payment.Status == PaymentStatus.Failed)
        {
            return Ok(new PaymentVerifyResponse(false, "پرداخت قبلاً ناموفق بوده است.", payment.RefId, payment.Order.OrderNumber, payment.Order.Status.ToString()));
        }

        // Use transaction for stock deduction + payment confirmation
        await using var tx = await _db.Database.BeginTransactionAsync();
        try
        {
            // reload with tracking
            var order = await _db.Orders.Include(o => o.Items).FirstAsync(o => o.Id == payment.OrderId);
            var dbPayment = await _db.Payments.FirstAsync(p => p.Id == payment.Id);

            // Check stock
            var productIds = order.Items.Select(i => i.ProductId).ToList();
            var products = await _db.Products.Where(p => productIds.Contains(p.Id)).ToDictionaryAsync(p => p.Id);
            foreach (var item in order.Items)
            {
                if (!products.TryGetValue(item.ProductId, out var product) || !product.IsActive)
                {
                    dbPayment.Status = PaymentStatus.Failed;
                    order.Status = OrderStatus.Cancelled;
                    await _db.SaveChangesAsync();
                    await tx.CommitAsync();
                    return Ok(new PaymentVerifyResponse(false, $"محصول '{item.ProductName}' ناموجود است.", null, order.OrderNumber, order.Status.ToString()));
                }
                if (product.Stock < item.Quantity)
                {
                    dbPayment.Status = PaymentStatus.Failed;
                    order.Status = OrderStatus.Cancelled;
                    await _db.SaveChangesAsync();
                    await tx.CommitAsync();
                    return Ok(new PaymentVerifyResponse(false, $"موجودی محصول '{item.ProductName}' کافی نیست.", null, order.OrderNumber, order.Status.ToString()));
                }
            }

            foreach (var item in order.Items)
            {
                products[item.ProductId].Stock -= item.Quantity;
            }

            dbPayment.Status = PaymentStatus.Paid;
            dbPayment.PaidAt = DateTime.UtcNow;
            dbPayment.RefId = $"REF-{DateTime.UtcNow:yyyyMMddHHmmss}-{Random.Shared.Next(10000, 99999)}";

            order.Status = OrderStatus.Paid;
            order.PaidAt = DateTime.UtcNow;

            await _db.SaveChangesAsync();
            await tx.CommitAsync();

            return Ok(new PaymentVerifyResponse(true, "پرداخت با موفقیت انجام شد.", dbPayment.RefId, order.OrderNumber, order.Status.ToString()));
        }
        catch
        {
            await tx.RollbackAsync();
            throw;
        }
    }

    [HttpPost("fail")]
    [Authorize]
    public async Task<ActionResult<PaymentVerifyResponse>> Fail(PaymentVerifyRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Authority)) return BadRequest(new ApiMessage("Authority الزامی است."));
        var payment = await _db.Payments.Include(p => p.Order).FirstOrDefaultAsync(p => p.Authority == req.Authority);
        if (payment == null || payment.Order == null) return NotFound(new ApiMessage("تراکنش یافت نشد."));

        var userIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
        var isAdmin = User.IsInRole("Admin");
        if (!isAdmin && (!int.TryParse(userIdClaim, out var uid) || payment.Order.UserId != uid)) return Forbid();

        if (payment.Status == PaymentStatus.Pending)
        {
            payment.Status = PaymentStatus.Failed;
            // keep order as PendingPayment so user can retry in a real system; for simplicity mark cancelled
            payment.Order.Status = OrderStatus.Cancelled;
            await _db.SaveChangesAsync();
        }

        return Ok(new PaymentVerifyResponse(false, "پرداخت ناموفق بود یا توسط کاربر لغو شد.", payment.RefId, payment.Order.OrderNumber, payment.Order.Status.ToString()));
    }

    private static string HtmlPage(string title, string body, string extraHead)
    {
        return $@"<!doctype html>
<html lang='fa' dir='rtl'>
<head>
<meta charset='utf-8'/>
<meta name='viewport' content='width=device-width,initial-scale=1'/>
<title>{System.Net.WebUtility.HtmlEncode(title)}</title>
<style>
  body{{font-family:Tahoma,Segoe UI,sans-serif;background:#f4f7fb;margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;color:#1f2a37}}
  .card{{background:#fff;max-width:520px;width:100%;border-radius:20px;padding:32px;box-shadow:0 10px 30px rgba(0,0,0,.08)}}
  .brand{{display:inline-block;background:#e8f7f1;color:#0f766e;padding:6px 12px;border-radius:999px;font-weight:700;margin-bottom:12px}}
  h1{{margin:0 0 8px;font-size:28px}} .muted{{color:#6b7280;margin-top:0}}
  .info{{background:#f8fafc;border:1px solid #e5e7eb;border-radius:14px;padding:16px;margin:20px 0}}
  .info div{{display:flex;justify-content:space-between;gap:16px;padding:8px 0}}
  .actions{{display:flex;gap:12px;flex-wrap:wrap}}
  .btn{{flex:1;text-align:center;text-decoration:none;padding:14px 16px;border-radius:12px;font-weight:700}}
  .success{{background:#0f766e;color:#fff}} .danger{{background:#fee2e2;color:#b91c1c}}
</style>
{extraHead}
</head>
<body>{body}</body>
</html>";
    }
}
