export interface LiquidProduct {
  id: string;
  name: string;
  category: "آکوستیک شفاف" | "نورپردازی اپتیکی" | "شارژ و میز کار" | "اکسسوری گلس";
  code: string;
  iorSpec: string;
  material: string;
  price: number;
  oldPrice: number;
  image: string;
  summary: string;
  finishes: { name: string; hex: string }[];
  featured?: boolean;
}

export const LIQUID_CONFIG = {
  brand: {
    name: "آرکا گلس استور",
    shortName: "آرکا گلس",
    latinMark: "ARKA LIQUID",
    tagline: "اشیای سخت‌افزاری از جنس شیشه مایع و نور",
    description:
      "فروشگاه تخصصی گجت‌های صوتی شفاف، چراغ‌های رومیزی بوروسیلیکات و پایه‌های شارژ اپتیکی با شکست نور واقعی و تراش CNC.",
    phone: "۰۲۱-۸۸۹۴۱۰۲۰",
    email: "atelier@arkaliquid.ir",
    instagram: "@arka.liquid",
    address: "تهران، خیابان فرشته، گالری آفتاب، طبقه همکف، واحد ۴",
    hours: "شنبه تا پنج‌شنبه · ۱۰:۳۰ تا ۲۱:۰۰",
  },

  media: {
    heroPrism: "/src/assets/images/liquid_glass_hero_1796314773497.jpg",
    earbudsCase: "/src/assets/images/liquid_glass_earbuds_1796314773410.jpg",
    flutedLamp: "/src/assets/images/liquid_glass_lamp_1796314774387.jpg",
    opticalDock: "/src/assets/images/liquid_glass_dock_1796314774611.jpg",
    studioHeadphones: "/src/assets/images/digital_light_headphones_1796301877442.jpg",
    crystalWatch: "/src/assets/images/digital_light_watch_1796301878540.jpg",
  },

  categories: ["همه", "آکوستیک شفاف", "نورپردازی اپتیکی", "شارژ و میز کار", "اکسسوری گلس"],

  products: [
    {
      id: "liq-1",
      name: "اسپیکر آکوستیک منشوری آرکا لومن S1",
      category: "آکوستیک شفاف",
      code: "LQ-152-S1",
      iorSpec: "n = 1.54 · کریستال اپتیکی",
      material: "شیشه بوروسیلیکات صیقلی + آلومینیوم آنودایز",
      price: 28900000,
      oldPrice: 32500000,
      image: "/src/assets/images/liquid_glass_hero_1796314773497.jpg",
      summary: "محفظه صوتی کاملاً شفاف با هدایتگر موج مخروطی که ضمن پخش صدای ۳۶۰ درجه، هاله نور فیروزه‌ای و کهربایی روی میز می‌تاباند.",
      finishes: [
        { name: "کریستال خالص", hex: "#E0F2FE" },
        { name: "فیروزه اقیانوسی", hex: "#06B6D4" },
        { name: "دودی کهربایی", hex: "#D97706" },
      ],
      featured: true,
    },
    {
      id: "liq-2",
      name: "هدفون داخل‌گوشی پالس مات + کیس یخی",
      category: "آکوستیک شفاف",
      code: "LQ-149-E2",
      iorSpec: "n = 1.49 · پلی‌کربنات نوری",
      material: "پوسته نیمه‌شفاف ضدخش + درایور ۱۱ میلی‌متری",
      price: 9400000,
      oldPrice: 10800000,
      image: "/src/assets/images/liquid_glass_earbuds_1796314773410.jpg",
      summary: "طراحی کپسول یخی با دید مستقیم به سیم‌پیچ مسی درایور، حذف نویز فعال تطبیقی و شارژ بی‌سیم.",
      finishes: [
        { name: "مه‌آلود یخی", hex: "#F1F5F9" },
        { name: "آبی یخچالی", hex: "#38BDF8" },
      ],
      featured: true,
    },
    {
      id: "liq-3",
      name: "چراغ رومیزی موج‌دار کاستیک وِیو",
      category: "نورپردازی اپتیکی",
      code: "LQ-151-L4",
      iorSpec: "n = 1.51 · بوروسیلیکات شیاردار",
      material: "استوانه شیشه دمیده‌شده با شیارهای عدسی",
      price: 11200000,
      oldPrice: 12900000,
      image: "/src/assets/images/liquid_glass_lamp_1796314774387.jpg",
      summary: "شیارهای عمودی بدنه، نور LED گرم و سرد را به خطوط کاستیک مواج روی دیوار و میز کار تبدیل می‌کند.",
      finishes: [
        { name: "شفاف رنگین‌کمانی", hex: "#BAE6FD" },
        { name: "عسلی گرم", hex: "#F59E0B" },
      ],
      featured: true,
    },
    {
      id: "liq-4",
      name: "پایه شارژ مگ‌سیف و دکمه چرخان شیشه‌ای",
      category: "شارژ و میز کار",
      code: "LQ-152-D8",
      iorSpec: "n = 1.52 · بلوک شیشه تراش‌خورده",
      material: "بلوک شیشه یکپارچه CNC + کویل شارژ ۱۵ وات",
      price: 7850000,
      oldPrice: 8600000,
      image: "/src/assets/images/liquid_glass_dock_1796314774611.jpg",
      summary: "استند ایستاده با عدسی قطور شیشه‌ای برای شکست نور محیطی همراه با دایال لمسی کنترل صدا و روشنایی.",
      finishes: [
        { name: "کریستال شفاف", hex: "#E2E8F0" },
        { name: "کبالت عمیق", hex: "#2563EB" },
      ],
      featured: true,
    },
    {
      id: "liq-5",
      name: "هدفون استودیویی ایرلس صدفی آرکا",
      category: "اکسسوری گلس",
      code: "LQ-147-H9",
      iorSpec: "n = 1.47 · پوشش شفاف سرامیکی",
      material: "چرم تنفس‌پذیر و کاپ آکوستیک شفاف",
      price: 16500000,
      oldPrice: 18200000,
      image: "/src/assets/images/digital_light_headphones_1796301877442.jpg",
      summary: "پخش صدای استودیویی بی‌سیم با باتری ۴۵ ساعته و بالشتک‌های نرم با روکش ضدتعریق.",
      finishes: [
        { name: "سفید مرواریدی", hex: "#F8FAFC" },
        { name: "نقره‌ای مات", hex: "#CBD5E1" },
      ],
    },
    {
      id: "liq-6",
      name: "ساعت اپتیکی تیتانیوم با شیشه یاقوت کبود",
      category: "اکسسوری گلس",
      code: "LQ-177-W3",
      iorSpec: "n = 1.77 · یاقوت کبود خمیده",
      material: "کریستال یاقوت گنبدی + فریم تیتانیوم برس‌خورده",
      price: 19800000,
      oldPrice: 21500000,
      image: "/src/assets/images/digital_light_watch_1796301878540.jpg",
      summary: "صفحه‌نمایش امولد زیر شیشه یاقوتی با زاویه دید بازتاب‌شکن و پایش پیوسته ضربان قلب.",
      finishes: [
        { name: "نقره‌ای یخی", hex: "#E0F2FE" },
        { name: "مشکی اپتیکی", hex: "#1E293B" },
      ],
    },
  ] as LiquidProduct[],

  opticalPillars: [
    {
      num: "۰۱",
      metric: "n = 1.52",
      title: "شکست نور واقعی در سطح مایع",
      desc: "برخلاف شیشه‌های مات ساده، فرم‌دهی لبه‌های محدب نور محیطی را در حاشیه اشیا متمرکز و منحنی می‌کند.",
    },
    {
      num: "۰۲",
      metric: "۹۲٪ عبور نور",
      title: "بوروسیلیکات گرید آزمایشگاهی",
      desc: "استفاده از شیشه کم‌آهن با شفافیت خالص تا در گذر زمان هیچ تغییر رنگ زردی ایجاد نشود.",
    },
    {
      num: "۰۳",
      metric: "CNC 0.02mm",
      title: "هم‌نشینی فلز و شیشه بدون چسب مرئی",
      desc: "اتصال قطعات آلومینیومی با تلورانس میکرومتری و رزین اپتیکی هم‌ضریب شکست.",
    },
  ],

  faqs: [
    {
      id: "lf1",
      question: "آیا بدنه محصولات شیشه‌ای در برابر ضربه و خط‌وخش مقاوم است؟",
      answer: "تمام قطعات شیشه‌ای آرکا از بوروسیلیکات حرارت‌دیده یا یاقوت کبود با سختی بالا ساخته می‌شوند و برای کاربری روزمره روی میز کار ایمن هستند.",
    },
    {
      id: "lf2",
      question: "بسته‌بندی و ضمانت سلامت ارسال چگونه انجام می‌شود؟",
      answer: "تمامی سفارش‌ها داخل فوم قالب‌گیری‌شده دوطبقه با بیمه کامل شکستگی ارسال می‌شوند و امکان تعویض فوری در صورت هرگونه آسیب حمل وجود دارد.",
    },
    {
      id: "lf3",
      question: "آیا امکان بازدید حضوری و مشاهده شکست نور در گالری وجود دارد؟",
      answer: "بله، هر روز شنبه تا پنج‌شنبه در گالری فرشته می‌توانید اسپیکرها و چراغ‌های کاستیک را زیر نورپردازی زنده تست کنید.",
    },
  ],
};
