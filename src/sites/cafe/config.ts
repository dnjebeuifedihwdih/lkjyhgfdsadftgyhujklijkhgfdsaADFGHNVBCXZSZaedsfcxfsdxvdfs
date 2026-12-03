import { StoryHighlight } from "../../shared/components/Stories";

/**
 * فایل تنظیمات مرکزی کافه و رُستری تخصصی آرکا
 * تمامی دانه‌های قهوه، تصاویر، منوی کافه و اطلاعات تماس از این فایل مدیریت می‌شوند.
 */
export const CAFE_CONFIG = {
  brand: {
    name: "کافه و رُستری آرکا",
    shortName: "رُستری آرکا",
    tagline: "عطر برشته‌کاری تازه، جرعه به جرعه",
    description:
      "رُستری تخصصی تک‌خاستگاه و کافه موج سوم در تهران؛ برشته‌کاری روزانه در بچ‌های کوچک و دم‌آوری دستی V60 و اسپرسو.",
    phone: "۰۹۱۲۳۴۵۶۷۸۹",
    instagram: "@arka.roastery",
    address: "تهران، خیابان کریم‌خان، کوچه بهار، عمارت آجرنمای آرکا، پلاک ۲۸",
    hours: "همه‌روزه · ۰۸:۰۰ تا ۲۳:۰۰",
  },

  media: {
    heroRoastery: "/src/assets/images/cafe_roastery_hero_1796301879978.jpg",
    coffeeBags: "/src/assets/images/cafe_coffee_bags_1796303328098.jpg",
  },

  stories: [
    {
      id: "cf-st-1",
      title: "پروفیل رُست امروز",
      ringColor: "#243A2E",
      coverImage: "/src/assets/images/cafe_roastery_hero_1796301879978.jpg",
      coverText: "۲۱۰°C",
      slides: [
        {
          id: "cfs1-1",
          title: "برشته‌کاری بچ شماره ۱۴۸",
          subtitle: "اتیوپی گوجی شسته · رُست لایت-مدیوم",
          caption: "ترک اول در دقیقه ۹:۱۲ با توسعه ۱۶ درصدی برای حفظ عطر یاس، هلو و لیموی شیرین.",
          gradient: "linear-gradient(160deg, #1A2B22 0%, #243A2E 100%)",
          accentColor: "#EDE6D9",
          image: "/src/assets/images/cafe_roastery_hero_1796301879978.jpg",
          metricValue: "۸۸٫۷۵",
          metricLabel: "امتیاز کاپینگ SCA",
          ctaLabel: "سفارش این دانه",
        },
      ],
    },
    {
      id: "cf-st-2",
      title: "بسته‌بندی روز",
      ringColor: "#3E271E",
      coverImage: "/src/assets/images/cafe_coffee_bags_1796303328098.jpg",
      coverText: "تازه",
      slides: [
        {
          id: "cfs2-1",
          title: "پاکت‌های کرافت سوپاپ‌دار",
          subtitle: "آسیاب سفارشی در لحظه بسته‌بندی",
          caption: "بلافاصله پس از گاززدایی کنترل‌شده، دانه‌ها بر اساس روش دم‌آوری شما آسیاب و ارسال می‌شوند.",
          gradient: "linear-gradient(160deg, #3E271E 0%, #1F140F 100%)",
          accentColor: "#EDE6D9",
          image: "/src/assets/images/cafe_coffee_bags_1796303328098.jpg",
          ctaLabel: "مشاهده دانه‌ها",
        },
      ],
    },
  ] as StoryHighlight[],

  roastCurveData: [
    { minute: "۰'", beanTemp: 195 },
    { minute: "۲'", beanTemp: 112 },
    { minute: "۴'", beanTemp: 146 },
    { minute: "۶'", beanTemp: 174 },
    { minute: "۸'", beanTemp: 196 },
    { minute: "۹:۳۰'", beanTemp: 207 },
    { minute: "۱۱'", beanTemp: 213 },
  ],

  beans: [
    {
      id: "bean-1",
      origin: "اتیوپی گوجی · هامبلا",
      roastLevel: "لایت",
      process: "طبیعی (Natural)",
      altitude: "۲۱۰۰ متر",
      notes: "هلو تازه · گل یاس · شکوفه پرتقال",
      acidityDots: 4,
      sweetnessDots: 5,
      bodyDots: 3,
      price250: 540000,
      scaScore: "۸۸٫۷",
      image: "/src/assets/images/cafe_coffee_bags_1796303328098.jpg",
      description: "تک‌خاستگاهی درخشان و میوه‌ای، ایده‌آل برای دم‌آوری دستی V60، کمکس و آئروپرس.",
    },
    {
      id: "bean-2",
      origin: "کلمبیا هویلا · پینک بوربن",
      roastLevel: "مدیوم",
      process: "شسته (Washed)",
      altitude: "۱۸۵۰ متر",
      notes: "کارامل نمکی · توت‌فرنگی · کاکائو شیرین",
      acidityDots: 4,
      sweetnessDots: 5,
      bodyDots: 4,
      price250: 590000,
      scaScore: "۸۸٫۲",
      image: "/src/assets/images/cafe_coffee_bags_1796303328098.jpg",
      description: "توازن بی‌نظیر شیرینی و اسیدیته لطیف؛ هم در اسپرسوساز و هم در قوری دمی فوق‌العاده است.",
    },
    {
      id: "bean-3",
      origin: "گواتمالا آنتیگوا · رزرو",
      roastLevel: "اسپرسو کلاسیک",
      process: "هانی (Honey)",
      altitude: "۱۶۵۰ متر",
      notes: "شکلات تلخ ۷۰٪ · فندق برشته · آلبالو",
      acidityDots: 3,
      sweetnessDots: 4,
      bodyDots: 5,
      price250: 495000,
      scaScore: "۸۷٫۴",
      image: "/src/assets/images/cafe_coffee_bags_1796303328098.jpg",
      description: "کرمای مخملی غلیظ و پس‌طعم شکلاتی عمیق؛ انتخاب اول برای اسپرسو، لاته و موکاپات.",
    },
    {
      id: "bean-4",
      origin: "کنیا نیری · SL28",
      roastLevel: "لایت",
      process: "شسته دوبل (Double Washed)",
      altitude: "۱۹۵۰ متر",
      notes: "انگور فرنگی سیاه · گریپ‌فروت · نیشکر",
      acidityDots: 5,
      sweetnessDots: 4,
      bodyDots: 4,
      price250: 620000,
      scaScore: "۸۹٫۲",
      image: "/src/assets/images/cafe_coffee_bags_1796303328098.jpg",
      description: "پروفیلی پرانرژی با اسیدیته آبدار مرکباتی و شفافیت مثال‌زدنی در لیوان کلد برو و فیلتر.",
    },
  ],

  menuSections: [
    {
      category: "بارِ دم‌آوری تخصصی و اسپرسو",
      items: [
        { name: "فیلتر V60 اتیوپی تک‌خاستگاه", note: "دم‌آوری سرمیز با آب معدنی تنظیم‌شده", price: 165000 },
        { name: "کورتادو مخملی آرکا", note: "دبل ریسترتو گواتمالا با شیر تازه کم‌لاکتوز", price: 135000 },
        { name: "فلت وایت کاراملی", note: "فوم ریز ابریشمی با شیرینی طبیعی دانه", price: 145000 },
        { name: "آیس کلد برو ۱۶ ساعته", note: "عصاره‌گیری سرد کنیا با یخ شفاف دست‌ساز", price: 155000 },
      ],
    },
    {
      category: "نوشیدنی‌های امضای فصلی و بیکری",
      items: [
        { name: "اسپرسو تونیک رزماری و نارنج", note: "ترکیب باطراوت اسپرسو روشن و عرقیات گلی", price: 175000 },
        { name: "ماچا لاته آیینی اوجی", note: "ماچای درجه یک ژاپنی با شیر جو دوسر", price: 185000 },
        { name: "کروسان کره‌ای بادام برشته", note: "پخت ساعت ۷ صبح با لایه‌های ۲۷گانه ترد", price: 140000 },
        { name: "تارت شکلات تلخ و نمک دریا", note: "گاناش ۷۲٪ اکوادور و خمیر سابله وانیلی", price: 160000 },
      ],
    },
  ],
};
