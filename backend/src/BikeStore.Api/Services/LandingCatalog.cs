using System.Text.Encodings.Web;
using System.Text.Json;
using BikeStore.Api.Data;
using BikeStore.Api.Dtos;
using BikeStore.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace BikeStore.Api.Services;

public static class LandingCatalog
{
    public const string DefaultTemplateKey = "eco-3d";
    public const string ActiveKey = "Landing:ActiveTemplate";
    public static string DataKey(string templateKey) => $"Landing:Data:{templateKey}";

    public static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true,
        Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping
    };

    public static readonly List<LandingTemplateInfoDto> Templates = new()
    {
        new("eco-3d", "طبیعت سه‌بعدی", "پالت سبز و آبی روشن، کره زمین سه‌بعدی با مدارهای چرخان، کارت دوچرخه معلق و پارالاکس با حرکت موس.", "روشن و طبیعی"),
        new("pulse-3d", "ضربان سلامت (تیره)", "تم تیره مدرن با درخشش نئون، حلقه‌های انرژی سه‌بعدی، خط ضربان قلب متحرک و کارت‌های شیشه‌ای.", "تیره و مدرن"),
        new("sky-3d", "آسمان پاک شهری", "تم آبی آسمانی روشن با شهر ایزومتریک سه‌بعدی، ابرهای متحرک، درختان سه‌بعدی و پارالاکس با حرکت موس.", "روشن و شهری"),
        new("minimal-3d", "مینیمال لوکس", "سبک مینیمال با تایپوگرافی بزرگ، تصویر سه‌بعدی معلق دوچرخه و چیدمان بنتو (Bento Grid) برای مزایا.", "مینیمال و لوکس"),
        new("davoudland", "لندینگ داوود", "صحنه سه‌بعدی متحرک امروزی: دوچرخه‌سوار با دوچرخه وارد صحنه می‌شود و ردی از هوای پاک، نور سبز و برگ‌های تازه به جا می‌گذارد.", "اختصاصی و سه‌بعدی")
    };

    public static bool IsValidTemplate(string? key) =>
        !string.IsNullOrWhiteSpace(key) && Templates.Any(t => t.Key == key);

    public static LandingContentDto DefaultFor(string templateKey) => templateKey switch
    {
        "pulse-3d" => new LandingContentDto
        {
            Badge = "قدرت قلب، انرژی زندگی",
            HeroTitle = "هر رکاب یک",
            HeroHighlight = "ضربان تازه",
            HeroAfter = "برای قلب و شهر",
            HeroSubtitle = "وقتی پدال می‌زنی، قلبت قوی‌تر می‌شود و شهر نفس تازه می‌کشد. دوچرخه‌سواری را به بخشی از هویت زندگی‌ات تبدیل کن.",
            PrimaryCtaText = "شروع حرکت",
            PrimaryCtaLink = "/products",
            SecondaryCtaText = "مزایای سلامتی",
            SecondaryCtaLink = "#benefits",
            HeroImageUrl = "/assets/images/products/aria-city.svg",
            PrimaryColor = "#2dd4bf",
            AccentColor = "#38bdf8",
            BgColor = "#071b22",
            Stats = new List<LandingStatItem>
            {
                new() { Value = "+۴۵٪", Label = "ظرفیت هوازی ریه" },
                new() { Value = "۰ گرم", Label = "انتشار CO2" },
                new() { Value = "۵۰۰", Label = "کالری سوزی در ساعت" }
            },
            FeaturesTitle = "قدرت واقعی در حرکت است",
            FeaturesSubtitle = "فواید علمی‌اثبات‌شده دوچرخه‌سواری برای بدن و محیط زیست",
            Features = new List<LandingFeatureItem>
            {
                new() { Icon = "💪", Title = "قلب قوی‌تر", Text = "افزایش استقامت قلبی-عروقی و بهبود گردش خون با تنها ۳۰ دقیقه رکاب در روز." },
                new() { Icon = "🧠", Title = "ذهن شفاف‌تر", Text = "کاهش استرس و اضطراب و افزایش تمرکز به لطف ترشح اندورفین و دوپامین." },
                new() { Icon = "🌱", Title = "شهر بدون دود", Text = "جایگزینی دوچرخه به جای خودرو شخصی در سفرهای کوتاه، هوای شهر را دگرگون می‌کند." }
            },
            ImpactBadge = "تحول سبز",
            ImpactTitle = "بدنی پویا، کره‌ای سبز",
            ImpactText = "علاوه بر سلامت جسم و روان، با انتخاب دوچرخه کمک مستقیمی به کاهش آلودگی هوا و گرمایش زمین می‌کنی.",
            ImpactItems = new List<LandingFeatureItem>
            {
                new() { Icon = "🔋", Title = "انرژی پایدار", Text = "تولید انرژی با پای خودت، بدون نیاز به سوخت فسیلی." },
                new() { Icon = "💚", Title = "کاهش فشار خون", Text = "ورزش هوازی منظم، بهترین دارو برای سلامت قلب و عروق است." },
                new() { Icon = "🏙️", Title = "ترافیک کمتر", Text = "جابه‌جایی سریع‌تر در ساعت‌های شلوغ شهر بدون استرس ترافیک." }
            },
            StepsTitle = "چالش ۷ روزه رکاب",
            Steps = new List<LandingFeatureItem>
            {
                new() { Icon = "🚲", Title = "روز اول: انتخاب", Text = "یک دوچرخه متناسب با قد و کاربری خودت انتخاب کن." },
                new() { Icon = "⏱️", Title = "هفته اول: تداوم", Text = "هر روز فقط ۲۰ دقیقه رکاب بزن؛ مهم شروع کردن است." },
                new() { Icon = "🏆", Title = "از روز هشتم: عادت", Text = "رکاب را جایگزین خودرو در مسیرهای کوتاه کن." }
            },
            CtaTitle = "ضربان قلبت را",
            CtaHighlight = "تغییر بده",
            CtaText = "همین امروز دوچرخه‌ات را انتخاب کن و به جمع دوچرخه‌سواران سلامت‌محور بپیوند."
        },
        "sky-3d" => new LandingContentDto
        {
            Badge = "شهر زیباست، وقتی نفس بکشد",
            HeroTitle = "آسمان آبی،",
            HeroHighlight = "خیابان‌های پاک",
            HeroAfter = "با دوچرخه",
            HeroSubtitle = "تصور کن صبح را با نسیم ملایم و هوای پاک شروع کنی؛ بدون دود، بدون ترافیک. دوچرخه راه حل ساده برای شهری بهتر است.",
            PrimaryCtaText = "مشاهده دوچرخه‌های شهری",
            PrimaryCtaLink = "/products",
            SecondaryCtaText = "چرا هوای پاک؟",
            SecondaryCtaLink = "#benefits",
            HeroImageUrl = "/assets/images/products/venice-city.svg",
            PrimaryColor = "#0284c7",
            AccentColor = "#10b981",
            BgColor = "#f0f9ff",
            Stats = new List<LandingStatItem>
            {
                new() { Value = "۲.۵ کیلوگرم", Label = "کاهش CO2 در هر ۱۰ کیلومتر" },
                new() { Value = "۱۰ برابر", Label = "فضای پارک کمتر نسبت به خودرو" },
                new() { Value = "۳۰٪", Label = "صرفه‌جویی در هزینه سفر شهری" }
            },
            FeaturesTitle = "هدیه‌ای برای شهر و خودت",
            FeaturesSubtitle = "تأثیر دوچرخه‌سواری فراتر از یک وسیله نقلیه است",
            Features = new List<LandingFeatureItem>
            {
                new() { Icon = "🌤️", Title = "هوای تمیزتر", Text = "کاهش ذرات معلق و گازهای گلخانه‌ای با کاهش استفاده از خودروهای شخصی." },
                new() { Icon = "🔇", Title = "شهر آرام‌تر", Text = "دوچرخه صدای ندارد؛ کمک به کاهش آلودگی صوتی و آرامش خیابان‌ها." },
                new() { Icon = "🚴", Title = "تناسب اندام", Text = "تقویت عضلات پا و بدون آسیب به مفصل زانو در مقایسه با دویدن." }
            },
            ImpactBadge = "شهر هوشمند",
            ImpactTitle = "زندگی شهری را دوباره کشف کن",
            ImpactText = "با دوچرخه پارک‌ها، خیابان‌ها و کوچه‌های زیبای شهر را بهتر ببین و از مسیر لذت ببر، نه فقط از مقصد.",
            ImpactItems = new List<LandingFeatureItem>
            {
                new() { Icon = "🌳", Title = "پارک‌های سبزتر", Text = "توجه بیشتر به فضاهای سبز و مسیرهای دوچرخه‌سواری." },
                new() { Icon = "💨", Title = "کاهش دود معکوس", Text = "هوای پاک‌تر برای کودکان و سالمندان شهر." },
                new() { Icon = "🤝", Title = "جامعه فعال‌تر", Text = "پیوستن به جامعه بزرگ علاقه‌مندان به زندگی سبز." }
            },
            StepsTitle = "مسیر ساده تا آسمان پاک",
            Steps = new List<LandingFeatureItem>
            {
                new() { Icon = "🧭", Title = "برنامه‌ریزی مسیر", Text = "مسیرهای امن و کم‌ترافیک نزدیک خانه یا محل کارت را پیدا کن." },
                new() { Icon = "🪖", Title = "ایمنی اول", Text = "کلاه ایمنی و تجهیزات بازتابنده را فراموش نکن." },
                new() { Icon = "☀️", Title = "از آفتاب لذت ببر", Text = "هر هفته چند بار سفرهای شهری‌ات را با دوچرخه انجام بده." }
            },
            CtaTitle = "هوای پاک",
            CtaHighlight = "از خودت شروع می‌شود",
            CtaText = "یک دوچرخه انتخاب کن و امروز مسیر تازه‌ای برای شهر و سلامتی خودت بساز."
        },
        "minimal-3d" => new LandingContentDto
        {
            Badge = "کالکشن سبک زندگی سالم",
            HeroTitle = "سادگی،",
            HeroHighlight = "رکاب بزن",
            HeroAfter = "و نفس تازه بکش.",
            HeroSubtitle = "کمتر انتخاب کن، بهتر زندگی کن. یک دوچرخه زیبا، یک شهر تمیزتر و بدنی که هر روز از تو تشکر می‌کند.",
            PrimaryCtaText = "انتخاب دوچرخه",
            PrimaryCtaLink = "/products",
            SecondaryCtaText = "بیشتر بدانید",
            SecondaryCtaLink = "#benefits",
            HeroImageUrl = "/assets/images/products/aria-city.svg",
            PrimaryColor = "#0f766e",
            AccentColor = "#d97706",
            BgColor = "#faf9f5",
            Stats = new List<LandingStatItem>
            {
                new() { Value = "۳۰ دقیقه", Label = "زمان کافی در روز" },
                new() { Value = "۱۰۰٪", Label = "انرژی پاک و طبیعی" },
                new() { Value = "۰", Label = "آلودگی صوتی و هوایی" }
            },
            FeaturesTitle = "اصول ساده، نتایج بزرگ",
            FeaturesSubtitle = "سه ستون اصلی سبک زندگی دوچرخه‌سواری",
            Features = new List<LandingFeatureItem>
            {
                new() { Icon = "🫀", Title = "سلامت پایدار", Text = "تقویت سیستم قلبی عروقی و کاهش خطر بیماری‌های مزمن در بلندمدت." },
                new() { Icon = "🍃", Title = "طبیعت زنده", Text = "هر سفر دوچرخه‌ای یک سفر کم‌مصرف و دوستدار طبیعت است." },
                new() { Icon = "✨", Title = "حس آزادی", Text = "آزادی از ترافیک، هزینه سوخت و محدودیت‌های جابه‌جایی شهری." }
            },
            ImpactBadge = "نگاه دقیق",
            ImpactTitle = "چرا این انتخاب مهم است؟",
            ImpactText = "ترکیب سلامت فردی و مسئولیت محیط‌زیستی در یک انتخاب ساده روزانه.",
            ImpactItems = new List<LandingFeatureItem>
            {
                new() { Icon = "🫁", Title = "تنفس عمیق‌تر", Text = "ریه‌های قوی‌تر و هوای پاک‌تر برای همه شهروندان." },
                new() { Icon = "🦵", Title = "مفاصل سالم‌تر", Text = "حرکت کم‌ضربه و مناسب برای همه گروه‌های سنی." },
                new() { Icon = "🌏", Title = "آینده پایدار", Text = "کاهش وابستگی به سوخت‌های فسیلی برای نسل‌های بعد." }
            },
            StepsTitle = "سه گام ساده",
            Steps = new List<LandingFeatureItem>
            {
                new() { Icon = "۰۱", Title = "انتخاب آگاهانه", Text = "مدل مناسب سبک زندگی خودت را پیدا کن." },
                new() { Icon = "۰۲", Title = "شروع آرام", Text = "از سفرهای کوتاه و لذت‌بخش شروع کن." },
                new() { Icon = "۰۳", Title = "زندگی سبز", Text = "دوچرخه را بخش جداناشدنی از روزت کن." }
            },
            CtaTitle = "تغییر بزرگ با",
            CtaHighlight = "یک رکاب کوچک",
            CtaText = "همین حالا دوچرخه دلخواهت را انتخاب کن و مسیر سالم‌تری را شروع کن."
        },
        "davoudland" => new LandingContentDto
        {
            Badge = "ردپای پاک، شهر زنده",
            HeroTitle = "هر رکاب،",
            HeroHighlight = "ردی از هوای پاک",
            HeroAfter = "به جا می‌گذارد",
            HeroSubtitle = "دوچرخه‌سوار مسیر را می‌رود و به جای دود و ترافیک، جریانی از هوای تازه، آرامش و انرژی خوب پشت سر خود به جا می‌گذارد. تو هم به این حرکت سبز بپیوند.",
            PrimaryCtaText = "انتخاب دوچرخه من",
            PrimaryCtaLink = "/products",
            SecondaryCtaText = "چرا رد پاکیزگی؟",
            SecondaryCtaLink = "#benefits",
            HeroImageUrl = "/assets/images/products/aria-city.svg",
            PrimaryColor = "#059669",
            AccentColor = "#0ea5e9",
            BgColor = "#effcf6",
            Stats = new List<LandingStatItem>
            {
                new() { Value = "۳۰ دقیقه", Label = "رکاب شاد و پرانرژی در روز" },
                new() { Value = "۰ گرم", Label = "دود و آلایندگی از اگزوز" },
                new() { Value = "۲.۵ کیلو", Label = "کاهش CO2 در هر ۱۰ کیلومتر" }
            },
            FeaturesTitle = "ردی که به جا می‌گذاری، شهر را عوض می‌کند",
            FeaturesSubtitle = "هر کیلومتر دوچرخه‌سواری یعنی یک جریان هوای پاک‌تر برای خیابان‌ها و انرژی تازه برای بدنت.",
            Features = new List<LandingFeatureItem>
            {
                new() { Icon = "🍃", Title = "رد پاکیزگی و هوای تازه", Text = "به جای گازهای خروجی خودرو، دوچرخه با سرعت باد نسیم تازه می‌سازد و هوای محله را شفاف‌تر نگه می‌دارد." },
                new() { Icon = "❤️", Title = "قلب توانا، ذهن شاداب", Text = "رکاب منظم ظرفیت ریه را بالا می‌برد، گردش خون را بهتر می‌کند و استرس یک روز کاری را از دوش شما برمی‌دارد." },
                new() { Icon = "🏙️", Title = "خیابان‌های آرام‌تر", Text = "کمتر شدن خودروهای شخصی یعنی ترافیک کمتر، صدای کمتر و شهری که برای آدم‌ها ساخته شده، نه فقط ماشین‌ها." }
            },
            ImpactBadge = "مسیر پاکیزگی",
            ImpactTitle = "از خیابان پر از دود تا جریان هوای پاک",
            ImpactText = "کافی است بخشی از سفرهای کوتاه روزانه‌ات را با دوچرخه انجام بدهی؛ تغییر را هم در نفس کشیدنت و هم در آسمان شهر حس خواهی کرد.",
            ImpactItems = new List<LandingFeatureItem>
            {
                new() { Icon = "🌬️", Title = "نسیم به جای دود", Text = "جایگزینی دوچرخه در سفرهای زیر ۵ کیلومتر بیشترین اثر را روی کاهش آلودگی هوا دارد." },
                new() { Icon = "🫁", Title = "تنفسی عمیق و آسان", Text = "هوای تمیزتر یعنی ریه‌های سالم‌تر برای خودت، خانواده‌ات و سایر شهروندان." },
                new() { Icon = "🌱", Title = "کره‌ای خنک‌تر", Text = "کاهش مصرف سوخت فسیلی، گام ملموس و روزمره در برابر گرمایش زمین است." }
            },
            StepsTitle = "سه قدم تا اولین رد پاکیزگی",
            Steps = new List<LandingFeatureItem>
            {
                new() { Icon = "🚲", Title = "دوچرخه‌ات را انتخاب کن", Text = "مدلی که با قد، سلیقه و مسیر روزانه‌ات جور است را از میان بهترین مدل‌ها پیدا کن." },
                new() { Icon = "🛣️", Title = "رکاب را شروع کن", Text = "با یک مسیر کوتاه و لذت‌بخش مثل رفتن به پارک یا محل کار شروع کن و ریتم بساز." },
                new() { Icon = "💨", Title = "رد هوای پاک بساز", Text = "هر روز که رکاب می‌زنی، جریانی از هوای پاک و سلامتی پشت سر خود به جا می‌گذاری." }
            },
            CtaTitle = "بگذار ردپای پاک",
            CtaHighlight = "از تو باقی بماند",
            CtaText = "دوچرخه دلخواهت را همین امروز انتخاب کن و با هر رکاب، مسیرت را به هوایی پاک‌تر تبدیل کن."
        },
        _ => new LandingContentDto
        {
            Badge = "حرکت سبز برای آینده بهتر",
            HeroTitle = "با هر رکاب،",
            HeroHighlight = "سلامتی خودت",
            HeroAfter = "و هوای شهر را نجات بده",
            HeroSubtitle = "دوچرخه‌سواری فقط یک ورزش نیست؛ یک انتخاب هوشمندانه برای بدن سالم‌تر، ذهن آرام‌تر و شهری با هوای پاک‌تر است. همین امروز اولین رکاب را بزن.",
            PrimaryCtaText = "انتخاب دوچرخه",
            PrimaryCtaLink = "/products",
            SecondaryCtaText = "چرا دوچرخه؟",
            SecondaryCtaLink = "#benefits",
            HeroImageUrl = "/assets/images/hero-bike.svg",
            PrimaryColor = "#10b981",
            AccentColor = "#38bdf8",
            BgColor = "#f3fbf8",
            Stats = new List<LandingStatItem>
            {
                new() { Value = "۳۰ دقیقه", Label = "رکاب روزانه برای سلامتی" },
                new() { Value = "۰٪", Label = "آلایندگی مستقیم" },
                new() { Value = "۷۲٪", Label = "کاهش ریسک بیماری قلبی" }
            },
            FeaturesTitle = "یک عادت کوچک، سه تغییر بزرگ",
            FeaturesSubtitle = "هر بار که به جای خودرو دوچرخه را انتخاب می‌کنی، به بدنت و به هوای شهر هدیه می‌دهی.",
            Features = new List<LandingFeatureItem>
            {
                new() { Icon = "❤️", Title = "سلامتی بدن و ذهن", Text = "دوچرخه‌سواری قلب را قوی‌تر می‌کند، استرس را کم می‌کند، به کنترل وزن کمک می‌کند و باعث ترشح هورمون‌های شادی‌بخش می‌شود." },
                new() { Icon = "🌿", Title = "هوای پاک برای شهر", Text = "هر سفر با دوچرخه یعنی یک خودروی کمتر در خیابان، یعنی کاهش دی‌اکسید کربن، آلودگی صوتی و آسمان آبی‌تر برای همه." },
                new() { Icon = "⚡", Title = "انرژی و صرفه‌جویی", Text = "بدون سوخت، بدون ترافیک‌های فرساینده و با هزینه‌ای بسیار کم جابه‌جا شو و انرژی روزت را چند برابر کن." }
            },
            ImpactBadge = "اثر واقعی روی زندگی",
            ImpactTitle = "بدن سالم‌تر، هوای پاک‌تر",
            ImpactText = "دوچرخه‌سواری یکی از ساده‌ترین راه‌ها برای کاهش آلودگی هوا و تقویت سلامت قلب، ریه و روان است. هر کیلومتر رکاب زدن یعنی یک قدم به سمت شهر تمیزتر.",
            ImpactItems = new List<LandingFeatureItem>
            {
                new() { Icon = "🫁", Title = "ریه‌های سالم‌تر", Text = "کاهش ماشین‌ها یعنی هوای تنفسی پاک‌تر برای تو و خانواده‌ات." },
                new() { Icon = "🚴", Title = "بدنی فعال‌تر", Text = "رکاب زدن عضلات پا، قلب و سیستم ایمنی بدن را تقویت می‌کند." },
                new() { Icon = "🌍", Title = "کاهش ردپای کربن", Text = "با دوچرخه به جای خودرو، ردپای کربن روزانه‌ات را به شکل چشمگیری کم می‌کنی." }
            },
            StepsTitle = "سه قدم تا رکاب زدن",
            Steps = new List<LandingFeatureItem>
            {
                new() { Icon = "🚲", Title = "دوچرخه‌ات را انتخاب کن", Text = "از بین مدل‌های شهری، کوهستان یا برقی، دوچرخه مناسب سبک زندگی‌ات را پیدا کن." },
                new() { Icon = "🗺️", Title = "مسیرت را مشخص کن", Text = "مسیرهای امن خانه تا محل کار یا پارک نزدیک را برای رکاب زدن انتخاب کن." },
                new() { Icon = "🌤️", Title = "هر روز رکاب بزن", Text = "حتی ۲۰ تا ۳۰ دقیقه رکاب روزانه، تفاوت بزرگی در سلامت و حال هوای شهر می‌سازد." }
            },
            CtaTitle = "یک رکاب تا",
            CtaHighlight = "هوای پاک‌تر",
            CtaText = "دوچرخه مناسب خودت را انتخاب کن و اولین قدم را برای سلامتی و محیط زیست بردار."
        }
    };

    public static async Task<string> GetActiveTemplateAsync(AppDbContext db)
    {
        var row = await db.SiteSettings.AsNoTracking().FirstOrDefaultAsync(s => s.Key == ActiveKey);
        var key = row?.JsonValue?.Trim().Trim('"');
        return IsValidTemplate(key) ? key! : DefaultTemplateKey;
    }

    public static async Task<LandingContentDto> GetTemplateContentAsync(AppDbContext db, string templateKey)
    {
        if (!IsValidTemplate(templateKey)) templateKey = DefaultTemplateKey;
        var def = DefaultFor(templateKey);
        var key = DataKey(templateKey);
        var row = await db.SiteSettings.AsNoTracking().FirstOrDefaultAsync(s => s.Key == key);
        if (row == null) return def;

        try
        {
            var saved = JsonSerializer.Deserialize<LandingContentDto>(row.JsonValue, JsonOptions);
            if (saved == null) return def;
            return MergeWithDefaults(saved, def);
        }
        catch (JsonException)
        {
            return def;
        }
    }

    public static async Task<DateTime?> SaveTemplateAsync(AppDbContext db, string templateKey, LandingContentDto content)
    {
        var def = DefaultFor(templateKey);
        var clean = MergeWithDefaults(content ?? new LandingContentDto(), def, sanitizeColors: true);
        var json = JsonSerializer.Serialize(clean, JsonOptions);
        await UpsertSettingAsync(db, DataKey(templateKey), json);
        return DateTime.UtcNow;
    }

    public static async Task SetActiveTemplateAsync(AppDbContext db, string templateKey)
    {
        if (!IsValidTemplate(templateKey)) templateKey = DefaultTemplateKey;
        await UpsertSettingAsync(db, ActiveKey, $"\"{templateKey}\"");
    }

    private static async Task UpsertSettingAsync(AppDbContext db, string key, string jsonValue)
    {
        var row = await db.SiteSettings.FirstOrDefaultAsync(s => s.Key == key);
        if (row == null)
        {
            db.SiteSettings.Add(new SiteSetting { Key = key, JsonValue = jsonValue, UpdatedAt = DateTime.UtcNow });
        }
        else
        {
            row.JsonValue = jsonValue;
            row.UpdatedAt = DateTime.UtcNow;
        }
        await db.SaveChangesAsync();
    }

    private static LandingContentDto MergeWithDefaults(LandingContentDto saved, LandingContentDto def, bool sanitizeColors = false)
    {
        string S(string? v, string fallback) => v ?? fallback;
        List<LandingFeatureItem> L(List<LandingFeatureItem>? v, List<LandingFeatureItem> fallback, int max = 12)
        {
            if (v == null) return fallback.Select(CloneFeature).ToList();
            return v.Take(max).Select(x => new LandingFeatureItem
            {
                Icon = S(x?.Icon, "✨"),
                Title = S(x?.Title, ""),
                Text = S(x?.Text, "")
            }).ToList();
        }

        return new LandingContentDto
        {
            Badge = S(saved.Badge, def.Badge),
            HeroTitle = S(saved.HeroTitle, def.HeroTitle),
            HeroHighlight = S(saved.HeroHighlight, def.HeroHighlight),
            HeroAfter = S(saved.HeroAfter, def.HeroAfter),
            HeroSubtitle = S(saved.HeroSubtitle, def.HeroSubtitle),
            PrimaryCtaText = S(saved.PrimaryCtaText, def.PrimaryCtaText),
            PrimaryCtaLink = S(saved.PrimaryCtaLink, def.PrimaryCtaLink),
            SecondaryCtaText = S(saved.SecondaryCtaText, def.SecondaryCtaText),
            SecondaryCtaLink = S(saved.SecondaryCtaLink, def.SecondaryCtaLink),
            HeroImageUrl = S(saved.HeroImageUrl, def.HeroImageUrl),
            PrimaryColor = Color(saved.PrimaryColor, def.PrimaryColor, sanitizeColors),
            AccentColor = Color(saved.AccentColor, def.AccentColor, sanitizeColors),
            BgColor = Color(saved.BgColor, def.BgColor, sanitizeColors),
            Stats = saved.Stats == null
                ? def.Stats.Select(s => new LandingStatItem { Value = s.Value, Label = s.Label }).ToList()
                : saved.Stats.Take(12).Select(s => new LandingStatItem { Value = S(s?.Value, ""), Label = S(s?.Label, "") }).ToList(),
            FeaturesTitle = S(saved.FeaturesTitle, def.FeaturesTitle),
            FeaturesSubtitle = S(saved.FeaturesSubtitle, def.FeaturesSubtitle),
            Features = L(saved.Features, def.Features),
            ImpactBadge = S(saved.ImpactBadge, def.ImpactBadge),
            ImpactTitle = S(saved.ImpactTitle, def.ImpactTitle),
            ImpactText = S(saved.ImpactText, def.ImpactText),
            ImpactItems = L(saved.ImpactItems, def.ImpactItems),
            StepsTitle = S(saved.StepsTitle, def.StepsTitle),
            Steps = L(saved.Steps, def.Steps),
            CtaTitle = S(saved.CtaTitle, def.CtaTitle),
            CtaHighlight = S(saved.CtaHighlight, def.CtaHighlight),
            CtaText = S(saved.CtaText, def.CtaText)
        };
    }

    private static LandingFeatureItem CloneFeature(LandingFeatureItem x) =>
        new() { Icon = x.Icon, Title = x.Title, Text = x.Text };

    private static string Color(string? value, string fallback, bool sanitize)
    {
        if (!sanitize) return string.IsNullOrWhiteSpace(value) ? fallback : value;
        if (string.IsNullOrWhiteSpace(value)) return fallback;
        var v = value.Trim();
        if (v.StartsWith('#') && (v.Length == 4 || v.Length == 7) && v.Skip(1).All(Uri.IsHexDigit)) return v;
        return fallback;
    }
}
