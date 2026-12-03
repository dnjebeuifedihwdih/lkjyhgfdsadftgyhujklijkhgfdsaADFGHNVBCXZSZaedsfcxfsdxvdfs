import { StoryHighlight } from "../../shared/components/Stories";

/**
 * فایل تنظیمات مرکزی داروخانه و کلینیک سلامت آرکا
 * تمامی محصولات، تصاویر استودیویی، کد IRC، مقالات، اطلاعات داروساز مسئول و ساعات کاری از این فایل قابل ویرایش است.
 */
export const PHARMACY_CONFIG = {
  brand: {
    name: "داروخانه و کلینیک سلامت آرکا",
    shortName: "آرکا فارما",
    tagline: "پشتیبانی بالینی، دقیق و سریع دارویی",
    description:
      "ارزیابی و آماده‌سازی نسخه زیر نظر مستقیم داروساز مسئول فنی، کنترل اصالت بارکد تی‌تک (TTAC) و ارسال بهداشتی با زنجیره سرد.",
    phone: "۰۹۱۲۳۴۵۶۷۸۹",
    emergencyPhone: "۱۱۵",
    instagram: "@arka.demo",
    address: "تهران، خیابان شریعتی، بالاتر از میرداماد، نبش کوچه سرو، پلاک ۱۱۰",
    hours: "همه‌روزه (حتی تعطیلات) · ۰۸:۰۰ تا ۲۳:۳۰",
    licenseNo: "پروانه رسمی وزارت بهداشت: ۱۴۰۵-۸۸۴۱۲",
    pharmacistName: "دکتر نوشین فرهادی",
    pharmacistCode: "داروساز مسئول فنی · نظام پزشکی ۴۹۱۲۰",
    freeDeliveryThreshold: 1200000,
  },

  media: {
    heroBotanical: "/src/assets/images/pharmacy_hero_botanical_1796300285529.jpg",
    supplementsBottle: "/src/assets/images/pharmacy_supplements_bottle_1796303328285.jpg",
    hyaluronicDropper: "/src/assets/images/cosmetics_skincare_dropper_1796303325499.jpg",
  },

  stories: [
    {
      id: "p-st-1",
      title: "زمان‌بندی مکمل",
      ringColor: "#0F6E5B",
      coverImage: "/src/assets/images/pharmacy_supplements_bottle_1796303328285.jpg",
      coverText: "آهن و کلسیم",
      slides: [
        {
          id: "ps1-1",
          title: "زمان‌بندی علمی مصرف مکمل‌ها",
          subtitle: "توصیه آموزشی دکتر فرهادی",
          caption:
            "جذب املاحی مانند آهن و کلسیم هنگام مصرف هم‌زمان کاهش می‌یابد؛ فاصله دست‌کم دو ساعته به جذب بهتر کمک می‌کند.",
          gradient: "linear-gradient(160deg, #0A352C 0%, #0F6E5B 100%)",
          accentColor: "#E6F3EF",
          image: "/src/assets/images/pharmacy_supplements_bottle_1796303328285.jpg",
          metricValue: "۲ ساعت",
          metricLabel: "فاصله استاندارد میان آهن و کلسیم",
          ctaLabel: "بررسی تداخلات آموزشی",
        },
      ],
    },
    {
      id: "p-st-2",
      title: "محافظت آفتاب",
      ringColor: "#0F6E5B",
      coverImage: "/src/assets/images/cosmetics_skincare_dropper_1796303325499.jpg",
      coverText: "SPF 50+",
      slides: [
        {
          id: "ps2-1",
          title: "تمدید ضدآفتاب هر ۳ ساعت",
          subtitle: "مراقبت روزانه سد دفاعی پوست",
          caption:
            "حتی در روزهای نیمه‌ابری، استفاده از مقدار استاندارد دو بند انگشت ضدآفتاب فلوئیدی برای صورت و گردن توصیه می‌شود.",
          gradient: "linear-gradient(160deg, #0F6E5B 0%, #0A352C 100%)",
          accentColor: "#E6F3EF",
          image: "/src/assets/images/cosmetics_skincare_dropper_1796303325499.jpg",
          ctaLabel: "مشاهده محصولات پوستی",
        },
      ],
    },
    {
      id: "p-st-3",
      title: "زنجیره سرد",
      ringColor: "#B45309",
      coverImage: "/src/assets/images/pharmacy_hero_botanical_1796300285529.jpg",
      coverText: "زیر ۴۵ دقیقه",
      slides: [
        {
          id: "ps3-1",
          title: "بسته‌بندی زنجیره سرد با کنترل دما",
          subtitle: "بهداشت کامل تا درب منزل",
          caption:
            "اقلام یخچالی و ویال‌های حساس در جعبه‌های عایق دما همراه با آیس‌پک استاندارد ارسال می‌شوند.",
          gradient: "linear-gradient(160deg, #0A352C 0%, #164E63 100%)",
          accentColor: "#E6F3EF",
          image: "/src/assets/images/pharmacy_hero_botanical_1796300285529.jpg",
          metricValue: "۲ تا ۸°C",
          metricLabel: "دمای استاندارد اقلام یخچالی در مسیر",
          ctaLabel: "ثبت نسخه آنلاین",
        },
      ],
    },
  ] as StoryHighlight[],

  categories: [
    { id: "all", title: "همه", count: "۶ قلم منتخب" },
    { id: "skincare", title: "پوست و آفتاب", count: "۲ محصول" },
    { id: "supplements", title: "مکمل و ویتامین", count: "۱ محصول" },
    { id: "rx", title: "اقلام نسخه‌ای", count: "۲ محصول (نیاز به نسخه)" },
    { id: "mom", title: "مادر و کودک", count: "۱ محصول" },
  ],

  products: [
    {
      id: "ph-1",
      name: "فلوئید ضدآفتاب بی‌رنگ بسیار سبک SPF50",
      brandLine: "درموکلینیک پاریس",
      dosage: "۵۰ میلی‌لیتر · مقاوم در برابر تعریق",
      ircCode: "IRC-12280441",
      category: "پوست و آفتاب",
      price: 540000,
      requiresRx: false,
      image: "/src/assets/images/pharmacy_supplements_bottle_1796303328285.jpg",
      summary: "مناسب پوست‌های مختلط و چرب با جذب فوری و بدون ایجاد رد سفیدی یا سنگینی.",
    },
    {
      id: "ph-2",
      name: "سافت‌ژل امگا ۳ خالص بدون بوی ماهی",
      brandLine: "نوتری‌مد سوئیس",
      dosage: "۶۰ عدد سافت‌ژل · EPA 180 / DHA 120",
      ircCode: "IRC-44901285",
      category: "مکمل و ویتامین",
      price: 680000,
      requiresRx: false,
      image: "/src/assets/images/pharmacy_supplements_bottle_1796303328285.jpg",
      summary: "تصفیه‌شده در چند مرحله برای حذف فلزات سنگین جهت پشتیبانی از قلب و تمرکز ذهنی.",
    },
    {
      id: "ph-3",
      name: "پماد موضعی تخصصی ترمیم و التهاب پوستی",
      brandLine: "درم‌اکسپرت کلینیکال",
      dosage: "تیوب ۳۰ گرم · مصرف طبق تجویز",
      ircCode: "IRC-77120934",
      category: "اقلام نسخه‌ای",
      price: 390000,
      requiresRx: true,
      image: "/src/assets/images/pharmacy_hero_botanical_1796300285529.jpg",
      summary: "تحویل تنها پس از بارگذاری تصویر یا کد رهگیری معتبر نسخه پزشک و تایید داروساز.",
    },
    {
      id: "ph-4",
      name: "لوسیون مرطوب‌کننده ملایم کودک و نوزاد",
      brandLine: "پدیاتریا کر",
      dosage: "۲۵۰ میلی‌لیتر · ضدحساسیت و فاقد عطر",
      ircCode: "IRC-33810519",
      category: "مادر و کودک",
      price: 420000,
      requiresRx: false,
      image: "/src/assets/images/pharmacy_hero_botanical_1796300285529.jpg",
      summary: "فرمولاسیون فاقد پارابن و اسانس با عصاره کلوئیدی جو دوسر و بابونه.",
    },
    {
      id: "ph-5",
      name: "سرم بالینی هیالورونیک اسید ۲٪ + B5",
      brandLine: "اسکین‌لب ژنو",
      dosage: "۳۰ میلی‌لیتر · شیشه قطره‌چکان استریل",
      ircCode: "IRC-51903422",
      category: "پوست و آفتاب",
      price: 760000,
      requiresRx: false,
      image: "/src/assets/images/cosmetics_skincare_dropper_1796303325499.jpg",
      summary: "آبرسانی چندلایه مولکولی و کمک به بازسازی سد لیپیدی پوست‌های حساس.",
    },
    {
      id: "ph-6",
      name: "داروی تنظیم قند و متابولیسم (نسخه‌ای)",
      brandLine: "فارماکولوژی استاندارد",
      dosage: "بسته ۳۰ عددی · نیازمند کد رهگیری",
      ircCode: "IRC-90821147",
      category: "اقلام نسخه‌ای",
      price: 495000,
      requiresRx: true,
      image: "/src/assets/images/pharmacy_supplements_bottle_1796303328285.jpg",
      summary: "مستلزم ثبت نسخه الکترونیک یا اسکن خوانای نسخه تاییدشده پزشک متخصص.",
    },
  ],

  routeJourney: [
    { step: "۰۱", title: "ثبت کد رهگیری یا تصویر نسخه", desc: "ارسال محرمانه نسخه الکترونیک بیمه یا نسخه کاغذی" },
    { step: "۰۲", title: "کنترل فنی توسط دکتر داروساز", desc: "بررسی دوز مصرف، تداخلات احتمالی و موجودی انبار" },
    { step: "۰۳", title: "پلمب امنیتی و زنجیره سرد", desc: "بسته‌بندی با برچسب کنترل اصالت و آیس‌پک برای اقلام یخچالی" },
    { step: "۰۴", title: "تحویل همراه با راهنمای چاپ‌شده", desc: "چاپ خوانای زمان‌بندی مصرف به زبان فارسی روی هر جعبه" },
  ],

  articles: [
    {
      id: "art-1",
      title: "چگونه یک روتین پوستی استاندارد و کم‌هزینه بسازیم؟",
      readTime: "۴ دقیقه مطالعه",
      category: "مراقبت پوست",
      excerpt: "شوینده غیرصابونی، مرطوب‌کننده سد محافظ و ضدآفتاب با SPF واقعی، سه پایه علمی مراقبت روزانه هستند.",
    },
    {
      id: "art-2",
      title: "اشتباهات رایج در نگهداری داروهای خانگی و یخچالی",
      readTime: "۳ دقیقه مطالعه",
      category: "ایمنی دارو",
      excerpt: "کمد حمام و بالای اجاق آشپزخانه به دلیل بخار و نوسان حرارت، اثربخشی قرص‌ها و شربت‌ها را کاهش می‌دهد.",
    },
    {
      id: "art-3",
      title: "آلرژی فصلی و اقدامات غیر دارویی برای تنفس راحت‌تر",
      readTime: "۵ دقیقه مطالعه",
      category: "بهداشت تنفسی",
      excerpt: "شست‌وشوی منظم مجرای بینی با سرم ایزوتونیک و فیلتر کردن هوای اتاق خواب پیش از خواب توصیه می‌شود.",
    },
  ],

  faqs: [
    {
      id: "pf1",
      question: "برای ثبت و تحویل اقلام نسخه‌ای چه اطلاعاتی لازم است؟",
      answer: "کافی است تصویر واضح نسخه پزشک یا کد رهگیری ۶ رقمی نسخه الکترونیک را در فرم ارسال نسخه ثبت کنید تا دکتر داروساز موجودی و اصالت آن را بررسی کند.",
    },
    {
      id: "pf2",
      question: "ارسال رایگان از چه مبلغی فعال می‌شود و چقدر زمان می‌برد؟",
      answer: "برای سفارش‌های بالای ۱٬۲۰۰٬۰۰۰ تومان در محدوده شهر ارسال رایگان است و تحویل اکسپرس به طور میانگین زیر ۴۵ دقیقه انجام می‌شود.",
    },
    {
      id: "pf3",
      question: "آیا پاسخگویی آنلاین داروساز جایگزین ویزیت پزشک است؟",
      answer: "خیر؛ راهنمایی داروساز صرفاً جهت مصرف صحیح، شرایط نگهداری و آگاهی از تداخلات است و جایگزین معاینه و تشخیص پزشک معالج نمی‌شود.",
    },
  ],
};
