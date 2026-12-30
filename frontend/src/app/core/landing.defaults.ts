import { LandingContent } from './models';

export interface LandingTemplateMeta {
  key: string;
  name: string;
  description: string;
  badgeText: string;
  dark: boolean;
  swatchPrimary: string;
  swatchAccent: string;
  swatchBg: string;
}

export const LANDING_TEMPLATE_META: LandingTemplateMeta[] = [
  {
    key: 'eco-3d',
    name: 'طبیعت سه‌بعدی',
    description: 'پالت سبز و آبی روشن، کره زمین سه‌بعدی با مدارهای چرخان، کارت دوچرخه معلق و پارالاکس با حرکت موس.',
    badgeText: 'روشن و طبیعی',
    dark: false,
    swatchPrimary: '#10b981',
    swatchAccent: '#38bdf8',
    swatchBg: '#f3fbf8'
  },
  {
    key: 'pulse-3d',
    name: 'ضربان سلامت (تیره)',
    description: 'تم تیره مدرن با درخشش نئون، حلقه‌های انرژی سه‌بعدی، خط ضربان قلب متحرک و کارت‌های شیشه‌ای.',
    badgeText: 'تیره و مدرن',
    dark: true,
    swatchPrimary: '#2dd4bf',
    swatchAccent: '#38bdf8',
    swatchBg: '#071b22'
  },
  {
    key: 'sky-3d',
    name: 'آسمان پاک شهری',
    description: 'تم آبی آسمانی روشن با شهر ایزومتریک سه‌بعدی، ابرهای متحرک، درختان سه‌بعدی و پارالاکس با موس.',
    badgeText: 'روشن و شهری',
    dark: false,
    swatchPrimary: '#0284c7',
    swatchAccent: '#10b981',
    swatchBg: '#f0f9ff'
  },
  {
    key: 'minimal-3d',
    name: 'مینیمال لوکس',
    description: 'سبک مینیمال با تایپوگرافی بزرگ، تصویر سه‌بعدی معلق دوچرخه و چیدمان بنتو (Bento Grid) برای مزایا.',
    badgeText: 'مینیمال و لوکس',
    dark: false,
    swatchPrimary: '#0f766e',
    swatchAccent: '#d97706',
    swatchBg: '#faf9f5'
  },
  {
    key: 'davoudland',
    name: 'لندینگ داوود',
    description: 'صحنه سه‌بعدی متحرک امروزی: دوچرخه‌سوار با دوچرخه وارد صحنه می‌شود و ردی از هوای پاک، نور سبز و برگ‌های تازه به جا می‌گذارد.',
    badgeText: 'اختصاصی و سه‌بعدی',
    dark: false,
    swatchPrimary: '#059669',
    swatchAccent: '#0ea5e9',
    swatchBg: '#effcf6'
  }
];

export const LANDING_PRESET_IMAGES = [
  { label: 'تصویر شاخص سایت', url: '/assets/images/hero-bike.svg' },
  { label: 'دوچرخه شهری آریا', url: '/assets/images/products/aria-city.svg' },
  { label: 'دوچرخه شهری ونیز', url: '/assets/images/products/venice-city.svg' },
  { label: 'دوچرخه کوهستان فالکون', url: '/assets/images/products/falcon-mtb.svg' },
  { label: 'دوچرخه برقی ولت', url: '/assets/images/products/volt-ebike.svg' },
  { label: 'دوچرخه برقی سیتی پلاس', url: '/assets/images/products/cityplus-ebike.svg' },
  { label: 'اسکوتر برقی اسمارت', url: '/assets/images/products/smart-scooter.svg' }
];

export const LANDING_PALETTES: { name: string; primary: string; accent: string; bg: string }[] = [
  { name: 'سبز طبیعت', primary: '#10b981', accent: '#38bdf8', bg: '#f3fbf8' },
  { name: 'سبز زمردی', primary: '#0f766e', accent: '#d97706', bg: '#faf9f5' },
  { name: 'آبی آسمانی', primary: '#0284c7', accent: '#10b981', bg: '#f0f9ff' },
  { name: 'بنفش آرام', primary: '#7c3aed', accent: '#0ea5e9', bg: '#f5f3ff' },
  { name: 'نارنجی انرژی', primary: '#ea580c', accent: '#16a34a', bg: '#fff7ed' },
  { name: 'نئون تیره', primary: '#2dd4bf', accent: '#38bdf8', bg: '#071b22' },
  { name: 'سرمه‌ای شب', primary: '#818cf8', accent: '#34d399', bg: '#0f172a' },
  { name: 'گل سرخ', primary: '#e11d48', accent: '#f59e0b', bg: '#fff1f2' }
];

export const LANDING_EMOJIS = ['❤️', '🌿', '⚡', '🫁', '🚴', '🌍', '🚲', '💪', '🧠', '💚', '🔋', '🏙️', '🌤️', '🔇', '🌳', '💨', '🤝', '🫀', '🍃', '✨', '⏱️', '🏆', '🗺️', '🪖', '☀️', '🔥', '💧', '🌱'];

const ECO_DEFAULT: LandingContent = {
  badge: 'حرکت سبز برای آینده بهتر',
  heroTitle: 'با هر رکاب،',
  heroHighlight: 'سلامتی خودت',
  heroAfter: 'و هوای شهر را نجات بده',
  heroSubtitle: 'دوچرخه‌سواری فقط یک ورزش نیست؛ یک انتخاب هوشمندانه برای بدن سالم‌تر، ذهن آرام‌تر و شهری با هوای پاک‌تر است. همین امروز اولین رکاب را بزن.',
  primaryCtaText: 'انتخاب دوچرخه',
  primaryCtaLink: '/products',
  secondaryCtaText: 'چرا دوچرخه؟',
  secondaryCtaLink: '#benefits',
  heroImageUrl: '/assets/images/hero-bike.svg',
  primaryColor: '#10b981',
  accentColor: '#38bdf8',
  bgColor: '#f3fbf8',
  stats: [
    { value: '۳۰ دقیقه', label: 'رکاب روزانه برای سلامتی' },
    { value: '۰٪', label: 'آلایندگی مستقیم' },
    { value: '۷۲٪', label: 'کاهش ریسک بیماری قلبی' }
  ],
  featuresTitle: 'یک عادت کوچک، سه تغییر بزرگ',
  featuresSubtitle: 'هر بار که به جای خودرو دوچرخه را انتخاب می‌کنی، به بدنت و به هوای شهر هدیه می‌دهی.',
  features: [
    { icon: '❤️', title: 'سلامتی بدن و ذهن', text: 'دوچرخه‌سواری قلب را قوی‌تر می‌کند، استرس را کم می‌کند، به کنترل وزن کمک می‌کند و باعث ترشح هورمون‌های شادی‌بخش می‌شود.' },
    { icon: '🌿', title: 'هوای پاک برای شهر', text: 'هر سفر با دوچرخه یعنی یک خودروی کمتر در خیابان، یعنی کاهش دی‌اکسید کربن، آلودگی صوتی و آسمان آبی‌تر برای همه.' },
    { icon: '⚡', title: 'انرژی و صرفه‌جویی', text: 'بدون سوخت، بدون ترافیک‌های فرساینده و با هزینه‌ای بسیار کم جابه‌جا شو و انرژی روزت را چند برابر کن.' }
  ],
  impactBadge: 'اثر واقعی روی زندگی',
  impactTitle: 'بدن سالم‌تر، هوای پاک‌تر',
  impactText: 'دوچرخه‌سواری یکی از ساده‌ترین راه‌ها برای کاهش آلودگی هوا و تقویت سلامت قلب، ریه و روان است. هر کیلومتر رکاب زدن یعنی یک قدم به سمت شهر تمیزتر.',
  impactItems: [
    { icon: '🫁', title: 'ریه‌های سالم‌تر', text: 'کاهش ماشین‌ها یعنی هوای تنفسی پاک‌تر برای تو و خانواده‌ات.' },
    { icon: '🚴', title: 'بدنی فعال‌تر', text: 'رکاب زدن عضلات پا، قلب و سیستم ایمنی بدن را تقویت می‌کند.' },
    { icon: '🌍', title: 'کاهش ردپای کربن', text: 'با دوچرخه به جای خودرو، ردپای کربن روزانه‌ات را به شکل چشمگیری کم می‌کنی.' }
  ],
  stepsTitle: 'سه قدم تا رکاب زدن',
  steps: [
    { icon: '🚲', title: 'دوچرخه‌ات را انتخاب کن', text: 'از بین مدل‌های شهری، کوهستان یا برقی، دوچرخه مناسب سبک زندگی‌ات را پیدا کن.' },
    { icon: '🗺️', title: 'مسیرت را مشخص کن', text: 'مسیرهای امن خانه تا محل کار یا پارک نزدیک را برای رکاب زدن انتخاب کن.' },
    { icon: '🌤️', title: 'هر روز رکاب بزن', text: 'حتی ۲۰ تا ۳۰ دقیقه رکاب روزانه، تفاوت بزرگی در سلامت و حال هوای شهر می‌سازد.' }
  ],
  ctaTitle: 'یک رکاب تا',
  ctaHighlight: 'هوای پاک‌تر',
  ctaText: 'دوچرخه مناسب خودت را انتخاب کن و اولین قدم را برای سلامتی و محیط زیست بردار.'
};

const DEFAULTS: Record<string, LandingContent> = {
  'eco-3d': ECO_DEFAULT,
  'pulse-3d': {
    ...ECO_DEFAULT,
    badge: 'قدرت قلب، انرژی زندگی',
    heroTitle: 'هر رکاب یک',
    heroHighlight: 'ضربان تازه',
    heroAfter: 'برای قلب و شهر',
    heroSubtitle: 'وقتی پدال می‌زنی، قلبت قوی‌تر می‌شود و شهر نفس تازه می‌کشد. دوچرخه‌سواری را به بخشی از هویت زندگی‌ات تبدیل کن.',
    primaryCtaText: 'شروع حرکت',
    primaryCtaLink: '/products',
    secondaryCtaText: 'مزایای سلامتی',
    secondaryCtaLink: '#benefits',
    heroImageUrl: '/assets/images/products/aria-city.svg',
    primaryColor: '#2dd4bf',
    accentColor: '#38bdf8',
    bgColor: '#071b22',
    stats: [
      { value: '+۴۵٪', label: 'ظرفیت هوازی ریه' },
      { value: '۰ گرم', label: 'انتشار CO2' },
      { value: '۵۰۰', label: 'کالری سوزی در ساعت' }
    ],
    featuresTitle: 'قدرت واقعی در حرکت است',
    featuresSubtitle: 'فواید علمی‌اثبات‌شده دوچرخه‌سواری برای بدن و محیط زیست',
    features: [
      { icon: '💪', title: 'قلب قوی‌تر', text: 'افزایش استقامت قلبی-عروقی و بهبود گردش خون با تنها ۳۰ دقیقه رکاب در روز.' },
      { icon: '🧠', title: 'ذهن شفاف‌تر', text: 'کاهش استرس و اضطراب و افزایش تمرکز به لطف ترشح اندورفین و دوپامین.' },
      { icon: '🌱', title: 'شهر بدون دود', text: 'جایگزینی دوچرخه به جای خودرو شخصی در سفرهای کوتاه، هوای شهر را دگرگون می‌کند.' }
    ],
    impactBadge: 'تحول سبز',
    impactTitle: 'بدنی پویا، کره‌ای سبز',
    impactText: 'علاوه بر سلامت جسم و روان، با انتخاب دوچرخه کمک مستقیمی به کاهش آلودگی هوا و گرمایش زمین می‌کنی.',
    impactItems: [
      { icon: '🔋', title: 'انرژی پایدار', text: 'تولید انرژی با پای خودت، بدون نیاز به سوخت فسیلی.' },
      { icon: '💚', title: 'کاهش فشار خون', text: 'ورزش هوازی منظم، بهترین دارو برای سلامت قلب و عروق است.' },
      { icon: '🏙️', title: 'ترافیک کمتر', text: 'جابه‌جایی سریع‌تر در ساعت‌های شلوغ شهر بدون استرس ترافیک.' }
    ],
    stepsTitle: 'چالش ۷ روزه رکاب',
    steps: [
      { icon: '🚲', title: 'روز اول: انتخاب', text: 'یک دوچرخه متناسب با قد و کاربری خودت انتخاب کن.' },
      { icon: '⏱️', title: 'هفته اول: تداوم', text: 'هر روز فقط ۲۰ دقیقه رکاب بزن؛ مهم شروع کردن است.' },
      { icon: '🏆', title: 'از روز هشتم: عادت', text: 'رکاب را جایگزین خودرو در مسیرهای کوتاه کن.' }
    ],
    ctaTitle: 'ضربان قلبت را',
    ctaHighlight: 'تغییر بده',
    ctaText: 'همین امروز دوچرخه‌ات را انتخاب کن و به جمع دوچرخه‌سواران سلامت‌محور بپیوند.'
  } as LandingContent,
  'sky-3d': {
    ...ECO_DEFAULT,
    badge: 'شهر زیباست، وقتی نفس بکشد',
    heroTitle: 'آسمان آبی،',
    heroHighlight: 'خیابان‌های پاک',
    heroAfter: 'با دوچرخه',
    heroSubtitle: 'تصور کن صبح را با نسیم ملایم و هوای پاک شروع کنی؛ بدون دود، بدون ترافیک. دوچرخه راه حل ساده برای شهری بهتر است.',
    primaryCtaText: 'مشاهده دوچرخه‌های شهری',
    primaryCtaLink: '/products',
    secondaryCtaText: 'چرا هوای پاک؟',
    secondaryCtaLink: '#benefits',
    heroImageUrl: '/assets/images/products/venice-city.svg',
    primaryColor: '#0284c7',
    accentColor: '#10b981',
    bgColor: '#f0f9ff',
    stats: [
      { value: '۲.۵ کیلوگرم', label: 'کاهش CO2 در هر ۱۰ کیلومتر' },
      { value: '۱۰ برابر', label: 'فضای پارک کمتر نسبت به خودرو' },
      { value: '۳۰٪', label: 'صرفه‌جویی در هزینه سفر شهری' }
    ],
    featuresTitle: 'هدیه‌ای برای شهر و خودت',
    featuresSubtitle: 'تأثیر دوچرخه‌سواری فراتر از یک وسیله نقلیه است',
    features: [
      { icon: '🌤️', title: 'هوای تمیزتر', text: 'کاهش ذرات معلق و گازهای گلخانه‌ای با کاهش استفاده از خودروهای شخصی.' },
      { icon: '🔇', title: 'شهر آرام‌تر', text: 'دوچرخه صدای ندارد؛ کمک به کاهش آلودگی صوتی و آرامش خیابان‌ها.' },
      { icon: '🚴', title: 'تناسب اندام', text: 'تقویت عضلات پا و بدون آسیب به مفصل زانو در مقایسه با دویدن.' }
    ],
    impactBadge: 'شهر هوشمند',
    impactTitle: 'زندگی شهری را دوباره کشف کن',
    impactText: 'با دوچرخه پارک‌ها، خیابان‌ها و کوچه‌های زیبای شهر را بهتر ببین و از مسیر لذت ببر، نه فقط از مقصد.',
    impactItems: [
      { icon: '🌳', title: 'پارک‌های سبزتر', text: 'توجه بیشتر به فضاهای سبز و مسیرهای دوچرخه‌سواری.' },
      { icon: '💨', title: 'کاهش دود معکوس', text: 'هوای پاک‌تر برای کودکان و سالمندان شهر.' },
      { icon: '🤝', title: 'جامعه فعال‌تر', text: 'پیوستن به جامعه بزرگ علاقه‌مندان به زندگی سبز.' }
    ],
    stepsTitle: 'مسیر ساده تا آسمان پاک',
    steps: [
      { icon: '🧭', title: 'برنامه‌ریزی مسیر', text: 'مسیرهای امن و کم‌ترافیک نزدیک خانه یا محل کارت را پیدا کن.' },
      { icon: '🪖', title: 'ایمنی اول', text: 'کلاه ایمنی و تجهیزات بازتابنده را فراموش نکن.' },
      { icon: '☀️', title: 'از آفتاب لذت ببر', text: 'هر هفته چند بار سفرهای شهری‌ات را با دوچرخه انجام بده.' }
    ],
    ctaTitle: 'هوای پاک',
    ctaHighlight: 'از خودت شروع می‌شود',
    ctaText: 'یک دوچرخه انتخاب کن و امروز مسیر تازه‌ای برای شهر و سلامتی خودت بساز.'
  } as LandingContent,
  'minimal-3d': {
    ...ECO_DEFAULT,
    badge: 'کالکشن سبک زندگی سالم',
    heroTitle: 'سادگی،',
    heroHighlight: 'رکاب بزن',
    heroAfter: 'و نفس تازه بکش.',
    heroSubtitle: 'کمتر انتخاب کن، بهتر زندگی کن. یک دوچرخه زیبا، یک شهر تمیزتر و بدنی که هر روز از تو تشکر می‌کند.',
    primaryCtaText: 'انتخاب دوچرخه',
    primaryCtaLink: '/products',
    secondaryCtaText: 'بیشتر بدانید',
    secondaryCtaLink: '#benefits',
    heroImageUrl: '/assets/images/products/aria-city.svg',
    primaryColor: '#0f766e',
    accentColor: '#d97706',
    bgColor: '#faf9f5',
    stats: [
      { value: '۳۰ دقیقه', label: 'زمان کافی در روز' },
      { value: '۱۰۰٪', label: 'انرژی پاک و طبیعی' },
      { value: '۰', label: 'آلودگی صوتی و هوایی' }
    ],
    featuresTitle: 'اصول ساده، نتایج بزرگ',
    featuresSubtitle: 'سه ستون اصلی سبک زندگی دوچرخه‌سواری',
    features: [
      { icon: '🫀', title: 'سلامت پایدار', text: 'تقویت سیستم قلبی عروقی و کاهش خطر بیماری‌های مزمن در بلندمدت.' },
      { icon: '🍃', title: 'طبیعت زنده', text: 'هر سفر دوچرخه‌ای یک سفر کم‌مصرف و دوستدار طبیعت است.' },
      { icon: '✨', title: 'حس آزادی', text: 'آزادی از ترافیک، هزینه سوخت و محدودیت‌های جابه‌جایی شهری.' }
    ],
    impactBadge: 'نگاه دقیق',
    impactTitle: 'چرا این انتخاب مهم است؟',
    impactText: 'ترکیب سلامت فردی و مسئولیت محیط‌زیستی در یک انتخاب ساده روزانه.',
    impactItems: [
      { icon: '🫁', title: 'تنفس عمیق‌تر', text: 'ریه‌های قوی‌تر و هوای پاک‌تر برای همه شهروندان.' },
      { icon: '🦵', title: 'مفاصل سالم‌تر', text: 'حرکت کم‌ضربه و مناسب برای همه گروه‌های سنی.' },
      { icon: '🌏', title: 'آینده پایدار', text: 'کاهش وابستگی به سوخت‌های فسیلی برای نسل‌های بعد.' }
    ],
    stepsTitle: 'سه گام ساده',
    steps: [
      { icon: '۰۱', title: 'انتخاب آگاهانه', text: 'مدل مناسب سبک زندگی خودت را پیدا کن.' },
      { icon: '۰۲', title: 'شروع آرام', text: 'از سفرهای کوتاه و لذت‌بخش شروع کن.' },
      { icon: '۰۳', title: 'زندگی سبز', text: 'دوچرخه را بخش جداناشدنی از روزت کن.' }
    ],
    ctaTitle: 'تغییر بزرگ با',
    ctaHighlight: 'یک رکاب کوچک',
    ctaText: 'همین حالا دوچرخه دلخواهت را انتخاب کن و مسیر سالم‌تری را شروع کن.'
  } as LandingContent,
  'davoudland': {
    ...ECO_DEFAULT,
    badge: 'ردپای پاک، شهر زنده',
    heroTitle: 'هر رکاب،',
    heroHighlight: 'ردی از هوای پاک',
    heroAfter: 'به جا می‌گذارد',
    heroSubtitle: 'دوچرخه‌سوار مسیر را می‌رود و به جای دود و ترافیک، جریانی از هوای تازه، آرامش و انرژی خوب پشت سر خود به جا می‌گذارد. تو هم به این حرکت سبز بپیوند.',
    primaryCtaText: 'انتخاب دوچرخه من',
    primaryCtaLink: '/products',
    secondaryCtaText: 'چرا رد پاکیزگی؟',
    secondaryCtaLink: '#benefits',
    heroImageUrl: '/assets/images/products/aria-city.svg',
    primaryColor: '#059669',
    accentColor: '#0ea5e9',
    bgColor: '#effcf6',
    stats: [
      { value: '۳۰ دقیقه', label: 'رکاب شاد و پرانرژی در روز' },
      { value: '۰ گرم', label: 'دود و آلایندگی از اگزوز' },
      { value: '۲.۵ کیلو', label: 'کاهش CO2 در هر ۱۰ کیلومتر' }
    ],
    featuresTitle: 'ردی که به جا می‌گذاری، شهر را عوض می‌کند',
    featuresSubtitle: 'هر کیلومتر دوچرخه‌سواری یعنی یک جریان هوای پاک‌تر برای خیابان‌ها و انرژی تازه برای بدنت.',
    features: [
      { icon: '🍃', title: 'رد پاکیزگی و هوای تازه', text: 'به جای گازهای خروجی خودرو، دوچرخه با سرعت باد نسیم تازه می‌سازد و هوای محله را شفاف‌تر نگه می‌دارد.' },
      { icon: '❤️', title: 'قلب توانا، ذهن شاداب', text: 'رکاب منظم ظرفیت ریه را بالا می‌برد، گردش خون را بهتر می‌کند و استرس یک روز کاری را از دوش شما برمی‌دارد.' },
      { icon: '🏙️', title: 'خیابان‌های آرام‌تر', text: 'کمتر شدن خودروهای شخصی یعنی ترافیک کمتر، صدای کمتر و شهری که برای آدم‌ها ساخته شده، نه فقط ماشین‌ها.' }
    ],
    impactBadge: 'مسیر پاکیزگی',
    impactTitle: 'از خیابان پر از دود تا جریان هوای پاک',
    impactText: 'کافی است بخشی از سفرهای کوتاه روزانه‌ات را با دوچرخه انجام بدهی؛ تغییر را هم در نفس کشیدنت و هم در آسمان شهر حس خواهی کرد.',
    impactItems: [
      { icon: '🌬️', title: 'نسیم به جای دود', text: 'جایگزینی دوچرخه در سفرهای زیر ۵ کیلومتر بیشترین اثر را روی کاهش آلودگی هوا دارد.' },
      { icon: '🫁', title: 'تنفسی عمیق و آسان', text: 'هوای تمیزتر یعنی ریه‌های سالم‌تر برای خودت، خانواده‌ات و سایر شهروندان.' },
      { icon: '🌱', title: 'کره‌ای خنک‌تر', text: 'کاهش مصرف سوخت فسیلی، گام ملموس و روزمره در برابر گرمایش زمین است.' }
    ],
    stepsTitle: 'سه قدم تا اولین رد پاکیزگی',
    steps: [
      { icon: '🚲', title: 'دوچرخه‌ات را انتخاب کن', text: 'مدلی که با قد، سلیقه و مسیر روزانه‌ات جور است را از میان بهترین مدل‌ها پیدا کن.' },
      { icon: '🛣️', title: 'رکاب را شروع کن', text: 'با یک مسیر کوتاه و لذت‌بخش مثل رفتن به پارک یا محل کار شروع کن و ریتم بساز.' },
      { icon: '💨', title: 'رد هوای پاک بساز', text: 'هر روز که رکاب می‌زنی، جریانی از هوای پاک و سلامتی پشت سر خود به جا می‌گذاری.' }
    ],
    ctaTitle: 'بگذار ردپای پاک',
    ctaHighlight: 'از تو باقی بماند',
    ctaText: 'دوچرخه دلخواهت را همین امروز انتخاب کن و با هر رکاب، مسیرت را به هوایی پاک‌تر تبدیل کن.'
  } as LandingContent
};

export function defaultLandingContent(templateKey: string): LandingContent {
  const def = DEFAULTS[templateKey] || ECO_DEFAULT;
  return JSON.parse(JSON.stringify(def));
}

export function ensureLandingContent(templateKey: string, raw?: Partial<LandingContent> | null): LandingContent {
  const def = defaultLandingContent(templateKey);
  if (!raw) return def;
  const merged: LandingContent = { ...def };
  (Object.keys(def) as (keyof LandingContent)[]).forEach(k => {
    const v = (raw as any)[k];
    if (v === undefined || v === null) return;
    if (Array.isArray((def as any)[k])) {
      if (Array.isArray(v)) (merged as any)[k] = v.map(x => ({ ...x }));
    } else {
      (merged as any)[k] = v;
    }
  });
  return merged;
}
