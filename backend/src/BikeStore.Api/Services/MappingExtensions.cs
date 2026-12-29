using BikeStore.Api.Dtos;
using BikeStore.Api.Models;

namespace BikeStore.Api.Services;

public static class MappingExtensions
{
    public static UserDto ToDto(this User u) => new(u.Id, u.FullName, u.Email, u.Phone, u.Address, u.Role.ToString());

    public static CategoryDto ToDto(this Category c) => new(c.Id, c.Name, c.Slug, c.Description, c.ImageUrl, c.Products?.Count ?? 0);

    public static ProductDto ToDto(this Product p)
    {
        var finalPrice = p.DiscountPrice.HasValue && p.DiscountPrice.Value > 0 && p.DiscountPrice.Value < p.Price
            ? p.DiscountPrice.Value : p.Price;
        return new ProductDto(
            p.Id, p.Name, p.Slug, p.Description, p.Type.ToString(), p.Brand,
            p.Price, p.DiscountPrice, p.Stock, p.Color, p.Size,
            p.MotorType.ToString(), p.RangeKm, p.ImageUrl, p.Gallery, p.IsFeatured, p.IsActive,
            p.CategoryId, p.Category?.Name ?? "", p.Category?.Slug ?? "", finalPrice);
    }

    public static OrderDto ToDto(this Order o) => new(
        o.Id, o.OrderNumber, o.Status.ToString(), o.Subtotal, o.ShippingCost, o.Total,
        o.RecipientName, o.Phone, o.Address, o.City, o.PostalCode, o.Notes,
        o.TrackingCode, o.AdminNote, o.CreatedAt, o.PaidAt, o.ShippedAt, o.DeliveredAt,
        o.Items.Select(i => new OrderItemDto(i.ProductId, i.ProductName, i.UnitPrice, i.Quantity, i.LineTotal, i.Product?.ImageUrl)).ToList(),
        o.Payment == null ? null : new PaymentDto(o.Payment.Id, o.Payment.Amount, o.Payment.Status.ToString(), o.Payment.Method, o.Payment.Gateway, o.Payment.Authority, o.Payment.RefId, o.Payment.CreatedAt, o.Payment.PaidAt),
        o.User == null ? null : o.User.ToDto());

    public static string Slugify(this string input)
    {
        if (string.IsNullOrWhiteSpace(input)) return Guid.NewGuid().ToString("N")[..8];
        var s = input.Trim().ToLowerInvariant();
        var chars = s.Select(ch => char.IsLetterOrDigit(ch) || ch is '-' or '_' ? ch : (ch == ' ' ? '-' : '\0'))
                     .Where(ch => ch != '\0').ToArray();
        var slug = new string(chars);
        while (slug.Contains("--")) slug = slug.Replace("--", "-");
        slug = slug.Trim('-');
        return string.IsNullOrWhiteSpace(slug) ? Guid.NewGuid().ToString("N")[..8] : slug;
    }
}
