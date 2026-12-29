namespace BikeStore.Api.Models;

public enum ProductType { Bicycle = 0, Scooter = 1 }
public enum ScooterMotorType { None = 0, Electric = 1, Gas = 2 }

public class Category
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string? ImageUrl { get; set; }
    public ICollection<Product> Products { get; set; } = new List<Product>();
}

public class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public ProductType Type { get; set; }
    public string Brand { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public decimal? DiscountPrice { get; set; }
    public int Stock { get; set; }
    public string? Color { get; set; }
    public string? Size { get; set; } // frame size / wheel size
    public ScooterMotorType MotorType { get; set; } = ScooterMotorType.None;
    public int? RangeKm { get; set; } // for electric
    public string? ImageUrl { get; set; }
    public string? Gallery { get; set; } // comma-separated URLs
    public bool IsFeatured { get; set; }
    public bool IsActive { get; set; } = true;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public int CategoryId { get; set; }
    public Category? Category { get; set; }
}
