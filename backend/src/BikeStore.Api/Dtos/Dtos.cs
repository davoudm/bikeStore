namespace BikeStore.Api.Dtos;

public record ApiMessage(string Message);
public record PagedResult<T>(IReadOnlyList<T> Items, int Total, int Page, int PageSize);

public record RegisterRequest(string FullName, string Email, string Password, string? Phone, string? Address);
public record LoginRequest(string Email, string Password);
public record AuthResponse(string Token, DateTime ExpiresAt, UserDto User);
public record UserDto(int Id, string FullName, string Email, string? Phone, string? Address, string Role);

public record CategoryDto(int Id, string Name, string Slug, string? Description, string? ImageUrl, int ProductCount);
public record CategoryCreateRequest(string Name, string Slug, string? Description, string? ImageUrl);

public record ProductDto(
    int Id, string Name, string Slug, string Description, string Type, string Brand,
    decimal Price, decimal? DiscountPrice, int Stock, string? Color, string? Size,
    string MotorType, int? RangeKm, string? ImageUrl, string? Gallery, bool IsFeatured, bool IsActive,
    int CategoryId, string CategoryName, string CategorySlug, decimal FinalPrice);

public record ProductCreateRequest(
    string Name, string Slug, string Description, string Type, string Brand,
    decimal Price, decimal? DiscountPrice, int Stock, string? Color, string? Size,
    string MotorType, int? RangeKm, string? ImageUrl, string? Gallery, bool IsFeatured, bool IsActive,
    int CategoryId);

public record ProductQuery(string? Q, string? Type, int? CategoryId, string? Brand, decimal? MinPrice, decimal? MaxPrice, string? Sort, bool? Featured, bool? InStock, int Page = 1, int PageSize = 12);

public class CartItemRequest
{
    public int ProductId { get; set; }
    public int Quantity { get; set; }
}

public class CheckoutRequest
{
    public string RecipientName { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string? City { get; set; }
    public string? PostalCode { get; set; }
    public string? Notes { get; set; }
    public string PaymentMethod { get; set; } = "Gateway";
    public string? CallbackUrl { get; set; }
    public List<CartItemRequest> Items { get; set; } = new();
}

public record OrderItemDto(int ProductId, string ProductName, decimal UnitPrice, int Quantity, decimal LineTotal, string? ImageUrl);
public record PaymentDto(int Id, decimal Amount, string Status, string Method, string? Gateway, string? Authority, string? RefId, DateTime CreatedAt, DateTime? PaidAt);
public record OrderDto(
    int Id, string OrderNumber, string Status, decimal Subtotal, decimal ShippingCost, decimal Total,
    string RecipientName, string Phone, string Address, string? City, string? PostalCode, string? Notes,
    string? TrackingCode, string? AdminNote, DateTime CreatedAt, DateTime? PaidAt, DateTime? ShippedAt, DateTime? DeliveredAt,
    List<OrderItemDto> Items, PaymentDto? Payment, UserDto? Customer);

public record OrderStatusUpdateRequest(string Status, string? TrackingCode, string? AdminNote);
public record PaymentStartResponse(int OrderId, string OrderNumber, string Authority, string PaymentUrl, decimal Amount);
public record PaymentVerifyRequest(string Authority);
public record PaymentVerifyResponse(bool Success, string Message, string? RefId, string OrderNumber, string Status);

public record DashboardStatsDto(
    int TotalOrders, int PendingOrders, int ProcessingOrders, int ShippedOrders, int DeliveredOrders,
    decimal TotalRevenue, int TotalProducts, int TotalCustomers, int LowStockProducts,
    List<RecentOrderDto> RecentOrders);

public record RecentOrderDto(int Id, string OrderNumber, string CustomerName, decimal Total, string Status, DateTime CreatedAt);
