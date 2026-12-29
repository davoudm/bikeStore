using BikeStore.Api.Data;
using BikeStore.Api.Dtos;
using BikeStore.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BikeStore.Api.Controllers;

[ApiController]
[Route("api/admin/landing")]
[Authorize(Roles = "Admin")]
public class AdminLandingController : ControllerBase
{
    private readonly AppDbContext _db;
    public AdminLandingController(AppDbContext db) { _db = db; }

    [HttpGet]
    public async Task<ActionResult<AdminLandingDto>> GetAll()
    {
        return Ok(await BuildAdminDtoAsync());
    }

    [HttpPut]
    public async Task<ActionResult<AdminLandingDto>> Save(LandingSaveRequest req)
    {
        var templateKey = LandingCatalog.IsValidTemplate(req.TemplateKey) ? req.TemplateKey : LandingCatalog.DefaultTemplateKey;
        var activeKey = LandingCatalog.IsValidTemplate(req.ActiveTemplate) ? req.ActiveTemplate : templateKey;

        if (req.Content == null)
            return BadRequest(new ApiMessage("محتوای لندینگ الزامی است."));

        await LandingCatalog.SaveTemplateAsync(_db, templateKey, req.Content);
        await LandingCatalog.SetActiveTemplateAsync(_db, activeKey);

        return Ok(await BuildAdminDtoAsync());
    }

    private async Task<AdminLandingDto> BuildAdminDtoAsync()
    {
        var active = await LandingCatalog.GetActiveTemplateAsync(_db);
        var dict = new Dictionary<string, LandingContentDto>();
        foreach (var t in LandingCatalog.Templates)
        {
            dict[t.Key] = await LandingCatalog.GetTemplateContentAsync(_db, t.Key);
        }

        var updatedAt = await _db.SiteSettings.AsNoTracking()
            .Where(s => s.Key.StartsWith("Landing:"))
            .MaxAsync(s => (DateTime?)s.UpdatedAt);

        return new AdminLandingDto(active, dict, LandingCatalog.Templates, updatedAt);
    }
}
