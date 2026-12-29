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
public class ProductsController : ControllerBase
{
    private readonly AppDbContext _db;
    public ProductsController(AppDbContext db) { _db = db; }

    [HttpGet]
    [AllowAnonymous]
    public async Task<ActionResult<PagedResult<ProductDto>>> GetAll([FromQuery] string? q, [FromQuery] string? type, [FromQuery] int? categoryId,
        [FromQuery] string? brand, [FromQuery] decimal? minPrice, [FromQuery] decimal? maxPrice, [FromQuery] string? sort,
        [FromQuery] bool? featured, [FromQuery] bool? inStock, [FromQuery] int page = 1, [FromQuery] int pageSize = 12, [FromQuery] bool includeInactive = false)
    {
        page = Math.Max(1, page);
        pageSize = Math.Clamp(pageSize, 1, 60);

        var query = _db.Products.Include(p => p.Category).AsQueryable();

        var isAdmin = User.Identity?.IsAuthenticated == true && User.IsInRole("Admin");
        if (!(includeInactive && isAdmin))
            query = query.Where(p => p.IsActive);

        if (!string.IsNullOrWhiteSpace(q))
        {
            var term = q.Trim().ToLower();
            query = query.Where(p => p.Name.ToLower().Contains(term) || p.Brand.ToLower().Contains(term) || p.Description.ToLower().Contains(term));
        }
        if (!string.IsNullOrWhiteSpace(type) && Enum.TryParse<ProductType>(type, true, out var pt))
            query = query.Where(p => p.Type == pt);
        if (categoryId.HasValue) query = query.Where(p => p.CategoryId == categoryId.Value);
        if (!string.IsNullOrWhiteSpace(brand)) query = query.Where(p => p.Brand.ToLower() == brand.Trim().ToLower());
        if (minPrice.HasValue) query = query.Where(p => (p.DiscountPrice ?? p.Price) >= minPrice.Value);
        if (maxPrice.HasValue) query = query.Where(p => (p.DiscountPrice ?? p.Price) <= maxPrice.Value);
        if (featured == true) query = query.Where(p => p.IsFeatured);
        if (inStock == true) query = query.Where(p => p.Stock > 0);

        query = sort switch
        {
            "priceAsc" => query.OrderBy(p => p.DiscountPrice ?? p.Price),
            "priceDesc" => query.OrderByDescending(p => p.DiscountPrice ?? p.Price),
            "newest" => query.OrderByDescending(p => p.CreatedAt),
            "name" => query.OrderBy(p => p.Name),
            _ => query.OrderByDescending(p => p.IsFeatured).ThenByDescending(p => p.CreatedAt)
        };

        var total = await query.CountAsync();
        var items = await query.Skip((page - 1) * pageSize).Take(pageSize).ToListAsync();
        return Ok(new PagedResult<ProductDto>(items.Select(p => p.ToDto()).ToList(), total, page, pageSize));
    }

    [HttpGet("featured")]
    [AllowAnonymous]
    public async Task<ActionResult<List<ProductDto>>> Featured()
    {
        var items = await _db.Products.Include(p => p.Category).Where(p => p.IsActive && p.IsFeatured)
            .OrderByDescending(p => p.CreatedAt).Take(8).ToListAsync();
        return Ok(items.Select(p => p.ToDto()).ToList());
    }

    [HttpGet("{id:int}")]
    [AllowAnonymous]
    public async Task<ActionResult<ProductDto>> GetById(int id)
    {
        var p = await _db.Products.Include(x => x.Category).FirstOrDefaultAsync(x => x.Id == id);
        if (p == null) return NotFound();
        if (!p.IsActive && !(User.Identity?.IsAuthenticated == true && User.IsInRole("Admin"))) return NotFound();
        return Ok(p.ToDto());
    }

    [HttpGet("slug/{slug}")]
    [AllowAnonymous]
    public async Task<ActionResult<ProductDto>> GetBySlug(string slug)
    {
        var p = await _db.Products.Include(x => x.Category).FirstOrDefaultAsync(x => x.Slug == slug);
        if (p == null) return NotFound();
        if (!p.IsActive && !(User.Identity?.IsAuthenticated == true && User.IsInRole("Admin"))) return NotFound();
        return Ok(p.ToDto());
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<ProductDto>> Create(ProductCreateRequest req)
    {
        var err = Validate(req);
        if (err != null) return BadRequest(new ApiMessage(err));
        var slug = string.IsNullOrWhiteSpace(req.Slug) ? req.Name.Slugify() : req.Slug.Slugify();
        if (await _db.Products.AnyAsync(p => p.Slug == slug)) return Conflict(new ApiMessage("اسلاگ محصول تکراری است."));
        if (!await _db.Categories.AnyAsync(c => c.Id == req.CategoryId)) return BadRequest(new ApiMessage("دسته‌بندی نامعتبر است."));

        var p = new Product();
        Apply(p, req, slug);
        _db.Products.Add(p);
        await _db.SaveChangesAsync();
        await _db.Entry(p).Reference(x => x.Category).LoadAsync();
        return CreatedAtAction(nameof(GetById), new { id = p.Id }, p.ToDto());
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<ProductDto>> Update(int id, ProductCreateRequest req)
    {
        var p = await _db.Products.FindAsync(id);
        if (p == null) return NotFound();
        var err = Validate(req);
        if (err != null) return BadRequest(new ApiMessage(err));
        var slug = string.IsNullOrWhiteSpace(req.Slug) ? req.Name.Slugify() : req.Slug.Slugify();
        if (await _db.Products.AnyAsync(x => x.Slug == slug && x.Id != id)) return Conflict(new ApiMessage("اسلاگ محصول تکراری است."));
        if (!await _db.Categories.AnyAsync(c => c.Id == req.CategoryId)) return BadRequest(new ApiMessage("دسته‌بندی نامعتبر است."));

        Apply(p, req, slug);
        await _db.SaveChangesAsync();
        await _db.Entry(p).Reference(x => x.Category).LoadAsync();
        return Ok(p.ToDto());
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var p = await _db.Products.FindAsync(id);
        if (p == null) return NotFound();
        var hasOrders = await _db.OrderItems.AnyAsync(i => i.ProductId == id);
        if (hasOrders)
        {
            p.IsActive = false; // soft delete to preserve order history
            await _db.SaveChangesAsync();
            return Ok(new ApiMessage("محصول دارای سابقه سفارش است؛ غیرفعال شد."));
        }
        _db.Products.Remove(p);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private static string? Validate(ProductCreateRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Name)) return "نام محصول الزامی است.";
        if (string.IsNullOrWhiteSpace(req.Brand)) return "برند الزامی است.";
        if (req.Price <= 0) return "قیمت باید بزرگتر از صفر باشد.";
        if (req.Stock < 0) return "موجودی نامعتبر است.";
        if (!Enum.TryParse<ProductType>(req.Type, true, out _)) return "نوع محصول نامعتبر است.";
        if (!Enum.TryParse<ScooterMotorType>(req.MotorType, true, out _)) return "نوع موتور نامعتبر است.";
        return null;
    }

    private static void Apply(Product p, ProductCreateRequest req, string slug)
    {
        p.Name = req.Name.Trim();
        p.Slug = slug;
        p.Description = req.Description?.Trim() ?? "";
        p.Type = Enum.Parse<ProductType>(req.Type, true);
        p.Brand = req.Brand.Trim();
        p.Price = req.Price;
        p.DiscountPrice = req.DiscountPrice;
        p.Stock = req.Stock;
        p.Color = req.Color?.Trim();
        p.Size = req.Size?.Trim();
        p.MotorType = Enum.Parse<ScooterMotorType>(req.MotorType, true);
        p.RangeKm = req.RangeKm;
        p.ImageUrl = req.ImageUrl?.Trim();
        p.Gallery = req.Gallery?.Trim();
        p.IsFeatured = req.IsFeatured;
        p.IsActive = req.IsActive;
        p.CategoryId = req.CategoryId;
    }
}
