# BikeStore (Angular + ASP.NET Core 8)

فروشگاه نمونه دوچرخه و اسکوتر با رابط کاربری فارسی (RTL) و بک‌اند REST.

## تکنولوژی‌ها
- **Backend:** ASP.NET Core Web API (.NET 8), EF Core (SQLite), JWT Auth, Swagger
- **Frontend:** Angular 17 (Standalone Components + Signals), RTL, Responsive

## اجرای سریع (Windows)
برای اجرای هم‌زمان بک‌اند و فرانت‌اند:
- `start-dev.bat` (یا `./start-dev.ps1`)

سرویس‌ها:
- Frontend: `http://localhost:4200`
- Backend API: `http://localhost:5000`
- Swagger: `http://localhost:5000/swagger`

## اجرای دستی
### Backend
```powershell
cd backend/src/BikeStore.Api
dotnet restore
dotnet run --project BikeStore.Api.csproj --launch-profile http
```

### Frontend
```powershell
cd frontend
npm install
npm start
```

## اطلاعات ورود نمونه (محیط توسعه)
- Admin: `admin@bikestore.local` / `Admin@12345`
- Customer: `customer@bikestore.local` / `Customer@123`

> این مقادیر دمو برای محیط توسعه هستند. برای استفاده واقعی، رمزها/کلید JWT را تغییر دهید.

## ساختار پروژه
- `backend/src/BikeStore.Api` - API، کنترلرها، مدل‌ها، EF Core، Auth
- `frontend/src/app` - صفحات Angular، سرویس‌ها، گاردها، کامپوننت‌ها
- `BikeStore.code-workspace` - ورک‌اسپیس VS Code (frontend + backend)

## نکته امنیتی (مهم برای ریپوی عمومی)
- مقادیر واقعی `Jwt:Key` و رمزهای Seed را در `appsettings.json` قرار ندهید.
- تنظیمات محلی/واقعی را در `backend/src/BikeStore.Api/appsettings.Development.json` (که در gitignore است) یا Environment Variables قرار دهید.
