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

public class LandingStatItem
{
    public string Value { get; set; } = string.Empty;
    public string Label { get; set; } = string.Empty;
}

public class LandingFeatureItem
{
    public string Icon { get; set; } = "✨";
    public string Title { get; set; } = string.Empty;
    public string Text { get; set; } = string.Empty;
}

public class LandingContentDto
{
    public string Badge { get; set; } = string.Empty;
    public string HeroTitle { get; set; } = string.Empty;
    public string HeroHighlight { get; set; } = string.Empty;
    public string HeroAfter { get; set; } = string.Empty;
    public string HeroSubtitle { get; set; } = string.Empty;
    public string PrimaryCtaText { get; set; } = string.Empty;
    public string PrimaryCtaLink { get; set; } = "/products";
    public string SecondaryCtaText { get; set; } = string.Empty;
    public string SecondaryCtaLink { get; set; } = "#benefits";
    public string HeroImageUrl { get; set; } = string.Empty;
    public string PrimaryColor { get; set; } = "#0f766e";
    public string AccentColor { get; set; } = "#38bdf8";
    public string BgColor { get; set; } = "#f3fbf8";
    public List<LandingStatItem> Stats { get; set; } = new();
    public string FeaturesTitle { get; set; } = string.Empty;
    public string FeaturesSubtitle { get; set; } = string.Empty;
    public List<LandingFeatureItem> Features { get; set; } = new();
    public string ImpactBadge { get; set; } = string.Empty;
    public string ImpactTitle { get; set; } = string.Empty;
    public string ImpactText { get; set; } = string.Empty;
    public List<LandingFeatureItem> ImpactItems { get; set; } = new();
    public string StepsTitle { get; set; } = string.Empty;
    public List<LandingFeatureItem> Steps { get; set; } = new();
    public string CtaTitle { get; set; } = string.Empty;
    public string CtaHighlight { get; set; } = string.Empty;
    public string CtaText { get; set; } = string.Empty;
}

public record LandingTemplateInfoDto(string Key, string Name, string Description, string BadgeText);

public record LandingPublicDto(string Template, LandingContentDto Content, DateTime? UpdatedAt);

public record AdminLandingDto(string ActiveTemplate, Dictionary<string, LandingContentDto> Templates, List<LandingTemplateInfoDto> AvailableTemplates, DateTime? UpdatedAt);

public record LandingSaveRequest(string ActiveTemplate, string TemplateKey, LandingContentDto Content);
