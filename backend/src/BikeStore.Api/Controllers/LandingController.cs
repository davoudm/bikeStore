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
public class LandingController : ControllerBase
{
    private readonly AppDbContext _db;
    public LandingController(AppDbContext db) { _db = db; }

    [HttpGet]
    [AllowAnonymous]
    public async Task<ActionResult<LandingPublicDto>> GetActive()
    {
        var active = await LandingCatalog.GetActiveTemplateAsync(_db);
        var content = await LandingCatalog.GetTemplateContentAsync(_db, active);
        var row = await _db.SiteSettings.AsNoTracking().FirstOrDefaultAsync(s => s.Key == LandingCatalog.DataKey(active));
        return Ok(new LandingPublicDto(active, content, row?.UpdatedAt));
    }
}
