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
public class AuthController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly IConfiguration _config;
    public AuthController(AppDbContext db, IConfiguration config) { _db = db; _config = config; }

    [HttpPost("register")]
    [AllowAnonymous]
    public async Task<ActionResult<AuthResponse>> Register(RegisterRequest req)
    {
        if (string.IsNullOrWhiteSpace(req.FullName) || string.IsNullOrWhiteSpace(req.Email) || string.IsNullOrWhiteSpace(req.Password))
            return BadRequest(new ApiMessage("نام، ایمیل و رمز عبور الزامی است."));

        var email = req.Email.Trim().ToLowerInvariant();
        if (await _db.Users.AnyAsync(u => u.Email == email))
            return Conflict(new ApiMessage("این ایمیل قبلاً ثبت شده است."));

        if (req.Password.Length < 6)
            return BadRequest(new ApiMessage("رمز عبور باید حداقل ۶ کاراکتر باشد."));

        var user = new User
        {
            FullName = req.FullName.Trim(),
            Email = email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(req.Password),
            Phone = req.Phone?.Trim(),
            Address = req.Address?.Trim(),
            Role = UserRole.Customer
        };
        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        var token = JwtHelper.GenerateToken(user, _config);
        var expires = DateTime.UtcNow.AddMinutes(int.TryParse(_config["Jwt:ExpiresMinutes"], out var m) ? m : 480);
        return Ok(new AuthResponse(token, expires, user.ToDto()));
    }

    [HttpPost("login")]
    [AllowAnonymous]
    public async Task<ActionResult<AuthResponse>> Login(LoginRequest req)
    {
        var email = (req.Email ?? "").Trim().ToLowerInvariant();
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == email);
        if (user == null || !BCrypt.Net.BCrypt.Verify(req.Password ?? "", user.PasswordHash))
            return Unauthorized(new ApiMessage("ایمیل یا رمز عبور اشتباه است."));

        var token = JwtHelper.GenerateToken(user, _config);
        var expires = DateTime.UtcNow.AddMinutes(int.TryParse(_config["Jwt:ExpiresMinutes"], out var m) ? m : 480);
        return Ok(new AuthResponse(token, expires, user.ToDto()));
    }

    [HttpGet("me")]
    [Authorize]
    public async Task<ActionResult<UserDto>> Me()
    {
        var userId = JwtHelper.GetUserId(User);
        if (userId == null) return Unauthorized();
        var user = await _db.Users.FindAsync(userId.Value);
        if (user == null) return Unauthorized();
        return Ok(user.ToDto());
    }
}
