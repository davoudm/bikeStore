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
public class CategoriesController : ControllerBase
{
    private readonly AppDbContext _db;
    public CategoriesController(AppDbContext db) { _db = db; }

    [HttpGet]
    [AllowAnonymous]
    public async Task<ActionResult<List<CategoryDto>>> GetAll()
    {
        var items = await _db.Categories.Include(c => c.Products.Where(p => p.IsActive)).OrderBy(c => c.Name).ToListAsync();
        return Ok(items.Select(c => c.ToDto()).ToList());
    }

    [HttpGet("{id:int}")]
    [AllowAnonymous]
    public async Task<ActionResult<CategoryDto>> GetById(int id)
    {
        var c = await _db.Categories.Include(x => x.Products).FirstOrDefaultAsync(x => x.Id == id);
        if (c == null) return NotFound();
        return Ok(c.ToDto());
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<CategoryDto>> Create(CategoryCreateRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.Name)) return BadRequest(new ApiMessage("نام دسته‌بندی الزامی است."));
        var slug = string.IsNullOrWhiteSpace(req.Slug) ? req.Name.Slugify() : req.Slug.Slugify();
        if (await _db.Categories.AnyAsync(c => c.Slug == slug)) return Conflict(new ApiMessage("اسلاگ تکراری است."));
        var c = new Category { Name = req.Name.Trim(), Slug = slug, Description = req.Description?.Trim(), ImageUrl = req.ImageUrl?.Trim() };
        _db.Categories.Add(c);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = c.Id }, c.ToDto());
    }

    [HttpPut("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<CategoryDto>> Update(int id, CategoryCreateRequest req)
    {
        var c = await _db.Categories.FindAsync(id);
        if (c == null) return NotFound();
        var slug = string.IsNullOrWhiteSpace(req.Slug) ? req.Name.Slugify() : req.Slug.Slugify();
        if (await _db.Categories.AnyAsync(x => x.Slug == slug && x.Id != id)) return Conflict(new ApiMessage("اسلاگ تکراری است."));
        c.Name = req.Name.Trim(); c.Slug = slug; c.Description = req.Description?.Trim(); c.ImageUrl = req.ImageUrl?.Trim();
        await _db.SaveChangesAsync();
        return Ok(c.ToDto());
    }

    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var c = await _db.Categories.Include(x => x.Products).FirstOrDefaultAsync(x => x.Id == id);
        if (c == null) return NotFound();
        if (c.Products.Any()) return BadRequest(new ApiMessage("این دسته دارای محصول است و قابل حذف نیست."));
        _db.Categories.Remove(c);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
