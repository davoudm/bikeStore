using BikeStore.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace BikeStore.Api.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(AppDbContext db, IConfiguration config)
    {
        await db.Database.EnsureCreatedAsync();

        // Ensure new tables exist even on databases created before they were added (EnsureCreated does not alter existing DBs)
        await db.Database.ExecuteSqlRawAsync(@"
CREATE TABLE IF NOT EXISTS ""SiteSettings"" (
    ""Id"" INTEGER NOT NULL CONSTRAINT ""PK_SiteSettings"" PRIMARY KEY AUTOINCREMENT,
    ""Key"" TEXT NOT NULL,
    ""JsonValue"" TEXT NOT NULL,
    ""UpdatedAt"" TEXT NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS ""IX_SiteSettings_Key"" ON ""SiteSettings"" (""Key"");
");

        if (!await db.Users.AnyAsync(u => u.Role == UserRole.Admin))
        {
            var adminEmail = config["Seed:AdminEmail"] ?? "admin@bikestore.local";
            var adminPassword = config["Seed:AdminPassword"] ?? "Admin@12345";
            var adminName = config["Seed:AdminName"] ?? "Admin";

            db.Users.Add(new User
            {
                FullName = adminName,
                Email = adminEmail.ToLowerInvariant(),
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(adminPassword),
                Role = UserRole.Admin,
                Phone = "09120000000",
                Address = "تهران"
            });
            await db.SaveChangesAsync();
        }

        if (await db.Categories.AnyAsync()) return;

        var categories = new List<Category>
        {
            new() { Name = "دوچرخه شهری", Slug = "city-bike", Description = "دوچرخه‌های راحت برای رفت‌وآمد روزمره", ImageUrl = "/assets/images/products/aria-city.svg" },
            new() { Name = "دوچرخه کوهستان", Slug = "mountain-bike", Description = "مناسب مسیرهای آفرود و طبیعت", ImageUrl = "/assets/images/products/falcon-mtb.svg" },
            new() { Name = "دوچرخه برقی", Slug = "electric-bike", Description = "پیمایش راحت‌تر با موتور کمکی", ImageUrl = "/assets/images/products/volt-ebike.svg" },
            new() { Name = "اسکوتر برقی", Slug = "electric-scooter", Description = "اسکوترهای برقی مدرن برای شهر", ImageUrl = "/assets/images/products/smart-scooter.svg" },
            new() { Name = "اسکوتر کلاسیک", Slug = "classic-scooter", Description = "اسکوترهای سبک و ساده", ImageUrl = "/assets/images/products/mini-scooter.svg" }
        };
        db.Categories.AddRange(categories);
        await db.SaveChangesAsync();

        var city = categories[0]; var mtb = categories[1]; var ebike = categories[2]; var escooter = categories[3]; var cscooter = categories[4];

        var products = new List<Product>
        {
            new() { Name="دوچرخه شهری آریا", Slug="aria-city-bike", Description="دوچرخه شهری سبک با بدنه آلومینیومی، مناسب استفاده روزمره و مسیرهای شهری. دارای صندلی راحت و دنده ۷ سرعته.", Type=ProductType.Bicycle, Brand="Aria", Price=18500000, DiscountPrice=16900000, Stock=12, Color="سبز", Size="28", ImageUrl="/assets/images/products/aria-city.svg", IsFeatured=true, IsActive=true, CategoryId=city.Id },
            new() { Name="دوچرخه شهری ونیز", Slug="venice-city-bike", Description="طراحی کلاسیک و مینیمال برای شهر. ترمز ویبریک، مناسب رفت‌وآمد کوتاه و سبک.", Type=ProductType.Bicycle, Brand="Venice", Price=14200000, Stock=8, Color="کرمی", Size="26", ImageUrl="/assets/images/products/venice-city.svg", IsFeatured=false, IsActive=true, CategoryId=city.Id },
            new() { Name="دوچرخه کوهستان فالکون", Slug="falcon-mtb", Description="دوچرخه کوهستان حرفه‌ای با کمک‌فنر جلو، فریم مقاوم و دنده ۲۱ سرعته برای مسیرهای سخت.", Type=ProductType.Bicycle, Brand="Falcon", Price=32500000, DiscountPrice=29900000, Stock=6, Color="مشکی-قرمز", Size="27.5", ImageUrl="/assets/images/products/falcon-mtb.svg", IsFeatured=true, IsActive=true, CategoryId=mtb.Id },
            new() { Name="دوچرخه کوهستان راک", Slug="rock-mtb", Description="مناسب کوهنوردی و مسیرهای خاکی. تایر پهن و بدنه مستحکم.", Type=ProductType.Bicycle, Brand="RockRide", Price=27800000, Stock=5, Color="آبی", Size="29", ImageUrl="/assets/images/products/rock-mtb.svg", IsFeatured=false, IsActive=true, CategoryId=mtb.Id },
            new() { Name="دوچرخه برقی ولت", Slug="volt-e-bike", Description="دوچرخه برقی با برد ۶۰ کیلومتر، باتری لیتیومی و موتور کمکی هوشمند. گزینه عالی برای مسیرهای طولانی شهری.", Type=ProductType.Bicycle, Brand="Volt", Price=59000000, DiscountPrice=54900000, Stock=4, Color="خاکستری", Size="27.5", MotorType=ScooterMotorType.Electric, RangeKm=60, ImageUrl="/assets/images/products/volt-ebike.svg", IsFeatured=true, IsActive=true, CategoryId=ebike.Id },
            new() { Name="اسکوتر برقی اسمارت", Slug="smart-e-scooter", Description="اسکوتر برقی تاشو با برد ۳۵ کیلومتر، وزن سبک و شارژ سریع. مناسب دانشجویان و کارمندان.", Type=ProductType.Scooter, Brand="SmartRide", Price=26500000, DiscountPrice=24900000, Stock=10, Color="مشکی", MotorType=ScooterMotorType.Electric, RangeKm=35, ImageUrl="/assets/images/products/smart-scooter.svg", IsFeatured=true, IsActive=true, CategoryId=escooter.Id },
            new() { Name="اسکوتر برقی پرو", Slug="pro-e-scooter", Description="مدل قدرتمند با برد ۵۵ کیلومتر، ترمز دیسکی و نمایشگر دیجیتال.", Type=ProductType.Scooter, Brand="UrbanPro", Price=39800000, Stock=7, Color="سفید", MotorType=ScooterMotorType.Electric, RangeKm=55, ImageUrl="/assets/images/products/pro-scooter.svg", IsFeatured=true, IsActive=true, CategoryId=escooter.Id },
            new() { Name="اسکوتر کلاسیک مینی", Slug="mini-classic-scooter", Description="اسکوتر ساده و سبک بدون موتور، مناسب تفریح و مسیرهای کوتاه.", Type=ProductType.Scooter, Brand="MiniGo", Price=6900000, Stock=15, Color="قرمز", MotorType=ScooterMotorType.None, ImageUrl="/assets/images/products/mini-scooter.svg", IsFeatured=false, IsActive=true, CategoryId=cscooter.Id },
            new() { Name="دوچرخه برقی سیتی پلاس", Slug="city-plus-e-bike", Description="دوچرخه برقی شهری با طراحی راحت، سبد جلو و برد ۴۵ کیلومتر.", Type=ProductType.Bicycle, Brand="CityPlus", Price=47500000, Stock=3, Color="آبی روشن", Size="26", MotorType=ScooterMotorType.Electric, RangeKm=45, ImageUrl="/assets/images/products/cityplus-ebike.svg", IsFeatured=false, IsActive=true, CategoryId=ebike.Id }
        };

        db.Products.AddRange(products);
        await db.SaveChangesAsync();
    }
}
