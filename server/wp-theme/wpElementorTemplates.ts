interface ElementorWidgetSpec {
  id: string;
  widgetType: string;
  settings: Record<string, unknown>;
}

function wrapElementorTemplate(title: string, sections: ElementorWidgetSpec[]) {
  return JSON.stringify(
    {
      version: "0.4",
      title,
      type: "page",
      content: sections.map((sec, idx) => ({
        id: `sec_${sec.id}_${idx}`,
        elType: "section",
        settings: {
          layout: "full_width",
          gap: "no",
        },
        elements: [
          {
            id: `col_${sec.id}_${idx}`,
            elType: "column",
            settings: {
              _column_size: 100,
              padding: { unit: "px", top: "0", right: "0", bottom: "0", left: "0", isLinked: true },
            },
            elements: [
              {
                id: `wid_${sec.id}_${idx}`,
                elType: "widget",
                widgetType: sec.widgetType,
                settings: sec.settings,
              },
            ],
          },
        ],
      })),
    },
    null,
    2
  );
}

export function getElementorTemplateMap(): Record<string, string> {
  return {
    cosmetics: wrapElementorTemplate("آرکا بیوتی استور (لوازم آرایشی)", [
      {
        id: "cos1",
        widgetType: "arka-header",
        settings: {
          demo_theme: "cosmetics",
          show_promo: "yes",
          promo_text: "جشنواره زیبایی آرکا · تا ۳۰٪ تخفیف روی سرم‌ها و ست‌های هدیه + ارسال رایگان",
          promo_bg: "#9F1239",
          promo_color: "#FFFFFF",
          logo_text: "آرکا",
          logo_sub: "فروشگاه تخصصی آرایشی",
          show_search: "yes",
          search_placeholder: "جستجوی سرم، کرم‌پودر، رژ لب یا نام برند...",
          show_cart: "yes",
          cta_text: "کلاب زیبایی آرکا",
          header_bg: "#FFFFFF",
          header_text: "#171416",
          cta_bg: "#171416",
          cta_color: "#FFFFFF",
          menu_items: [
            { _id: "m1", label: "آرایش صورت و لب", url: { url: "#products" } },
            { _id: "m2", label: "مراقبت پوست", url: { url: "#skincare" } },
            { _id: "m3", label: "عطر و ادکلن", url: { url: "#perfume" } },
            { _id: "m4", label: "روتین‌ساز پوست", url: { url: "#tools" } },
            { _id: "m5", label: "برندهای جهانی", url: { url: "#brands" } },
          ],
        },
      },
      {
        id: "cos2",
        widgetType: "arka-stories",
        settings: {
          section_title: "استوری‌ها و تست رنگ زنده",
          ring_color: "#9F1239",
          stories: [
            { _id: "s1", title: "سرم نیاسینامید", cover: { url: "cosmetics_skincare_dropper_1796303325499.jpg" }, slide_sub: "تست بافت و جذب", caption: "جذب فوری بدون چسبندگی با فرمولاسیون ضدلک بالینی.", cta_text: "خرید سرم" },
            { _id: "s2", title: "پالت مخملی", cover: { url: "cosmetics_makeup_kit_1796303326826.jpg" }, slide_sub: "کالکشن جدید", caption: "سواچ واقعی روی پوست گندمی و روشن با ماندگاری ۲۴ ساعته.", cta_text: "دیدن رنگ‌ها" },
            { _id: "s3", title: "عطر امبر رز", cover: { url: "cosmetics_perfume_amber_1796303326308.jpg" }, slide_sub: "ادوپرفیوم اورجینال", caption: "نت آغازین ترنج و قلب گل رز دمشقی با پخش بوی عالی.", cta_text: "مشاهده عطر" },
          ],
        },
      },
      {
        id: "cos3",
        widgetType: "arka-hero",
        settings: {
          demo_theme: "cosmetics",
          kicker: "کالکشن ویژه ۱۴۰۵ · تضمین اصالت کالا",
          headline: "تغییر محسوس لطافت پوست با سرم‌های علمی و میکاپ مخملی",
          subtitle: "تمامی محصولات با بچ‌کد قابل استعلام و تاریخ انقضای بلندمدت عرضه می‌شوند.",
          hero_image: { url: "cosmetics_hero_editorial_1796303326874.jpg" },
          box_bg: "#F3EFF1",
          box_text: "#171416",
          kicker_color: "#9F1239",
          buttons: [
            { _id: "b1", text: "مشاهده پیشنهادهای شگفت‌انگیز", url: { url: "#products" }, bg_color: "#9F1239", text_color: "#FFFFFF", border_color: "transparent", radius: 12 },
            { _id: "b2", text: "طراحی روتین اختصاصی", url: { url: "#tools" }, bg_color: "#FFFFFF", text_color: "#171416", border_color: "#D4D4D8", radius: 12 },
          ],
        },
      },
      {
        id: "cos4",
        widgetType: "arka-banners-categories",
        settings: {
          section_title: "برندهای برتر جهانی",
          display_mode: "brand-circles",
          items: [
            { _id: "br1", title: "لورآل پاریس", latin_badge: "L'ORÉAL", bg_color: "#FFF1F2", text_color: "#9F1239" },
            { _id: "br2", title: "اوردینری", latin_badge: "ORDINARY", bg_color: "#F4F4F5", text_color: "#18181B" },
            { _id: "br3", title: "کلینیک", latin_badge: "CLINIQUE", bg_color: "#ECFDF5", text_color: "#065F46" },
            { _id: "br4", title: "شارلوت تیلبری", latin_badge: "CHARLOTTE", bg_color: "#FEF2F2", text_color: "#881337" },
            { _id: "br5", title: "ایوروشه", latin_badge: "YVES ROCHER", bg_color: "#F0FDF4", text_color: "#166534" },
          ],
        },
      },
      {
        id: "cos5",
        widgetType: "arka-woo-products",
        settings: {
          section_title: "آفرهای داغ و منتخب آرایشی",
          card_variant: "cosmetics",
          layout_mode: "grid",
          columns: 4,
          data_source: "hybrid",
          btn_bg: "#171416",
          btn_color: "#FFFFFF",
          price_color: "#9F1239",
          badge_bg: "#E11D48",
          items: [
            { _id: "p1", title: "رژ لب مایع مخملی ولوت مات آرکا", brand_or_cat: "آرایش لب · مات مخملی", price: 980000, old_price: 1250000, discount_pct: 22, shades_csv: "رز چوبی:#9E5B61,قرمز یاقوتی:#7A263C,نود هلویی:#C48C7D", image: { url: "cosmetics_makeup_kit_1796303326826.jpg" }, btn_text: "افزودن به سبد" },
            { _id: "p2", title: "سرم تخصصی نیاسینامید ۱۰٪ + زینک ۱٪", brand_or_cat: "مراقبت پوست", price: 1180000, old_price: 1420000, discount_pct: 17, image: { url: "cosmetics_skincare_dropper_1796303325499.jpg" }, btn_text: "افزودن به سبد" },
            { _id: "p3", title: "ادوپرفیوم زنانه امبر بلوم ۱۰۰ میل", brand_or_cat: "عطر و ادکلن", price: 4850000, old_price: 5600000, discount_pct: 13, image: { url: "cosmetics_perfume_amber_1796303326308.jpg" }, btn_text: "افزودن به سبد" },
            { _id: "p4", title: "کرم‌پودر کاور ابریشمی SPF30", brand_or_cat: "آرایش صورت", price: 1640000, old_price: 1950000, discount_pct: 16, shades_csv: "عاجی روشن:#F2D5C4,بژ طبیعی:#DFB398,برنز گرم:#BE8465", image: { url: "cosmetics_hero_editorial_1796303326874.jpg" }, btn_text: "افزودن به سبد" },
          ],
        },
      },
      {
        id: "cos6",
        widgetType: "arka-interactive-tools",
        settings: {
          tool_type: "cosmetics_routine",
          title: "روتین‌ساز هوشمند بر اساس نوع پوست",
          subtitle: "نوع پوست خود را انتخاب کنید تا روتین ۳ مرحله‌ای با ۱۵٪ تخفیف ست اختصاصی آماده شود.",
          box_bg: "#FFFFFF",
          box_text: "#171416",
          accent_color: "#9F1239",
        },
      },
      {
        id: "cos7",
        widgetType: "arka-footer",
        settings: {
          brand_name: "آرکا بیوتی استور",
          phone: "۰۲۱-۸۸۹۴۲۱۰۵",
          footer_bg: "#171416",
          footer_text: "#F4F4F5",
          accent_color: "#FB7185",
          about_text: "تهران، بلوار ناهید شرقی، پلاک ۱۸ · فروش تخصصی محصولات آرایشی و بهداشتی اورجینال",
        },
      },
    ]),

    digital: wrapElementorTemplate("فروشگاه کالای دیجیتال آرکا مال", [
      {
        id: "dig1",
        widgetType: "arka-header",
        settings: {
          demo_theme: "digital",
          show_promo: "yes",
          promo_text: "خرید اقساطی بدون ضامن دیجیتال آرکا مال · ارسال فوری با گارانتی ۱۸ ماهه شرکتی",
          promo_bg: "#0C1F4A",
          promo_color: "#FFFFFF",
          logo_text: "آرکا مال",
          logo_sub: "فروشگاه تخصصی فناوری",
          show_search: "yes",
          search_placeholder: "جستجوی گوشی آیفون، لپ‌تاپ، هدفون یا ساعت هوشمند...",
          cta_text: "محاسبه اقساط",
          cta_url: { url: "#tools" },
          header_bg: "#FFFFFF",
          header_text: "#0F172A",
          cta_bg: "#1653E0",
          cta_color: "#FFFFFF",
          menu_items: [
            { _id: "dm1", label: "گوشی موبایل", url: { url: "#products" } },
            { _id: "dm2", label: "لپ‌تاپ و اولترابوک", url: { url: "#laptops" } },
            { _id: "dm3", label: "هدفون و صدا", url: { url: "#audio" } },
            { _id: "dm4", label: "ساعت هوشمند", url: { url: "#watch" } },
            { _id: "dm5", label: "مجله فناوری", url: { url: "#mag" } },
          ],
        },
      },
      {
        id: "dig2",
        widgetType: "arka-hero",
        settings: {
          demo_theme: "digital",
          kicker: "پرچم‌داران ۱۴۰۵ با رجیستری و گارانتی اصلی",
          headline: "فناوری حرفه‌ای برای کار، خلق محتوا و گیمینگ",
          subtitle: "مقایسه دقیق مشخصات فنی، نقد اقساطی آسان و ارسال بیمه شده به سراسر کشور.",
          hero_image: { url: "digital_hero_flagship_1796300285694.jpg" },
          box_bg: "#1653E0",
          box_text: "#FFFFFF",
          kicker_color: "#DBEAFE",
          buttons: [
            { _id: "db1", text: "مشاهده پرفروش‌ترین‌ها", url: { url: "#products" }, bg_color: "#FFFFFF", text_color: "#0C1F4A", border_color: "transparent", radius: 10 },
            { _id: "db2", text: "شبیه‌ساز اقساط", url: { url: "#tools" }, bg_color: "transparent", text_color: "#FFFFFF", border_color: "#93C5FD", radius: 10 },
          ],
        },
      },
      {
        id: "dig3",
        widgetType: "arka-banners-categories",
        settings: {
          section_title: "دسته‌بندی‌های تخصصی آرکا مال",
          display_mode: "category-tiles",
          items: [
            { _id: "dc1", title: "موبایل پرچم‌دار", image: { url: "digital_light_phone_hero_1796301878615.jpg" } },
            { _id: "dc2", title: "لپ‌تاپ مهندسی", image: { url: "digital_light_laptop_1796301877367.jpg" } },
            { _id: "dc3", title: "هدفون بی‌سیم", image: { url: "digital_light_headphones_1796301877442.jpg" } },
            { _id: "dc4", title: "ساعت هوشمند", image: { url: "digital_light_watch_1796301878540.jpg" } },
          ],
        },
      },
      {
        id: "dig4",
        widgetType: "arka-woo-products",
        settings: {
          section_title: "لپ‌تاپ‌ها و اولترابوک‌ها (با جدول مشخصات ۴ خطی)",
          card_variant: "digital-laptop",
          layout_mode: "grid",
          columns: 4,
          data_source: "hybrid",
          btn_bg: "#1653E0",
          btn_color: "#FFFFFF",
          price_color: "#0F172A",
          items: [
            { _id: "dl1", title: "مک‌بوک پرو ۱۴ اینچ M4 Pro", brand_or_cat: "اپل · گارانتی ۱۸ ماهه", price: 118500000, old_price: 124000000, discount_pct: 5, specs_4lines: "پردازنده|Apple M4 Pro\nرم|۲۴ گیگابایت\nحافظه|۱ ترابایت SSD\nنمایشگر|Liquid Retina XDR", image: { url: "digital_light_laptop_1796301877367.jpg" }, btn_text: "خرید یا قسطی" },
            { _id: "dl2", title: "آیفون ۱۶ پرو مکس ۲۵۶ گیگابایت", brand_or_cat: "اپل · رجیستر شده", price: 89900000, old_price: 94000000, discount_pct: 4, specs_4lines: "تراشه|A18 Pro\nدوربین|۴۸ مگاپیکسل ProRAW\nبدنه|تیتانیوم گرید ۵\nنمایشگر|۶.۹ اینچ ۱۲۰Hz", image: { url: "digital_light_phone_hero_1796301878615.jpg" }, btn_text: "خرید یا قسطی" },
            { _id: "dl3", title: "هدفون سونی WH-1000XM5", brand_or_cat: "صدا و موسیقی", price: 18400000, old_price: 20500000, discount_pct: 10, specs_4lines: "نویزکنسلینگ|۸ میکروفون فعال\nشارژدهی|۳۰ ساعت\nبلوتوث|نسخه ۵.۳ LDAC\nوزن|۲۵۰ گرم", image: { url: "digital_light_headphones_1796301877442.jpg" }, btn_text: "افزودن به سبد" },
            { _id: "dl4", title: "اپل واچ اولترا ۲ تیتانیوم", brand_or_cat: "پوشیدنی هوشمند", price: 42600000, old_price: 45000000, discount_pct: 5, specs_4lines: "سایز|۴۹ میلی‌متر\nروشنایی|۳۰۰۰ نیت\nمقاومت|۱۰۰ متر آب\nباتری|۳۶ تا ۷۲ ساعت", image: { url: "digital_light_watch_1796301878540.jpg" }, btn_text: "افزودن به سبد" },
          ],
        },
      },
      {
        id: "dig5",
        widgetType: "arka-interactive-tools",
        settings: {
          tool_type: "digital_installments",
          title: "محاسبه‌گر آنلاین خرید اقساطی آرکا مال",
          subtitle: "مبلغ پیش‌پرداخت و تعداد اقساط دلخواه خود را تنظیم کنید.",
          box_bg: "#FFFFFF",
          box_text: "#0F172A",
          accent_color: "#1653E0",
        },
      },
      {
        id: "dig6",
        widgetType: "arka-editorial-list",
        settings: {
          section_title: "مجله و راهنمای خرید فناوری",
          list_style: "digital-magazine",
          bg_color: "#FFFFFF",
          text_color: "#0F172A",
          items: [
            { _id: "dm1", title: "مقایسه جامع چیپست M4 Pro با نسل قبل در رندرینگ", metric: "خواندن ۴ دقیقه", subtitle: "بررسی تخصصی سرعت خروجی پروژه در نرم‌افزارهای مهندسی.", image: { url: "digital_light_laptop_1796301877367.jpg" } },
            { _id: "dm2", title: "راهنمای انتخاب هدفون با نویزکنسلینگ واقعی", metric: "خواندن ۵ دقیقه", subtitle: "چرا میکروفون‌های دوگانه و کدک LDAC تفاوت ایجاد می‌کنند؟", image: { url: "digital_light_headphones_1796301877442.jpg" } },
          ],
        },
      },
      {
        id: "dig7",
        widgetType: "arka-footer",
        settings: {
          brand_name: "آرکا مال دیجیتال",
          phone: "۰۲۱-۴۳۰۰۸۸۹۰",
          footer_bg: "#0C1F4A",
          footer_text: "#E2E8F0",
          accent_color: "#60A5FA",
          about_text: "تهران، تقاطع ولیعصر و طالقانی، مرکز تخصصی فناوری آرکا · گارانتی ۱۸ ماهه رسمی",
        },
      },
    ]),

    beauty: wrapElementorTemplate("خانه زیبایی آرکا (آتلیه مدرن)", [
      {
        id: "bea1",
        widgetType: "arka-header",
        settings: {
          demo_theme: "beauty",
          show_promo: "yes",
          promo_text: "پذیرش VIP عروس و خدمات کالر و بالیاژ فصل بهار · رزرو آنلاین بدون معطلی",
          promo_bg: "#1A0F14",
          promo_color: "#F4EBDD",
          logo_text: "آتلیه زیبایی آرکا",
          logo_sub: "POP ATELIER",
          show_search: "",
          cta_text: "رزرو آنلاین نوبت",
          cta_url: { url: "#services" },
          header_bg: "#F4EBDD",
          header_text: "#1A0F14",
          cta_bg: "#E8546B",
          cta_color: "#FFFFFF",
        },
      },
      {
        id: "bea2",
        widgetType: "arka-hero",
        settings: {
          demo_theme: "beauty",
          kicker: "تایپوگرافی مدرن · خدمات تخصصی مو و میکاپ",
          headline: "درخشش امضا؛ جایی که هنر رنگ با سلامت مو یکی می‌شود",
          subtitle: "بهترین متریال‌های آلمانی و ایتالیایی، کادر متخصص بین‌المللی و محیط آرامش‌بخش.",
          hero_image: { url: "beauty_hero_editorial_1796300285100.jpg" },
          use_arch: "yes",
          box_bg: "#EFE2CE",
          box_text: "#1A0F14",
          kicker_color: "#E8546B",
          buttons: [
            { _id: "bb1", text: "رزرو نوبت آنلاین", url: { url: "#services" }, bg_color: "#1A0F14", text_color: "#F4EBDD", border_color: "transparent", radius: 24 },
            { _id: "bb2", text: "مشاهده گالری تغییرات", url: { url: "#tools" }, bg_color: "transparent", text_color: "#1A0F14", border_color: "#1A0F14", radius: 24 },
          ],
        },
      },
      {
        id: "bea3",
        widgetType: "arka-interactive-tools",
        settings: {
          tool_type: "beauty_before_after",
          title: "مقایسه واقعی قبل و بعد خدمات آتلیه آرکا",
          subtitle: "لغزنده را بکشید تا نتیجه بالیاژ ابریشمی و احیای کراتینه را ببینید.",
          box_bg: "#FAF4EA",
          box_text: "#1A0F14",
          accent_color: "#E8546B",
          before_img: { url: "beauty_hero_editorial_1796300285100.jpg" },
          after_img: { url: "beauty_lookbook_atelier_1796300287473.jpg" },
        },
      },
      {
        id: "bea4",
        widgetType: "arka-editorial-list",
        settings: {
          section_title: "تعرفه شفاف خدمات آتلیه و رزرو",
          list_style: "beauty-services",
          bg_color: "#FAF4EA",
          text_color: "#1A0F14",
          items: [
            { _id: "bs1", title: "بالیاژ تخصصی آمبره + اولاپلکس درمانی", metric: "از ۳,۸۰۰,۰۰۰ تومان", subtitle: "زمان اجرا: ۳.۵ ساعت · با مواد بدون آمونیاک" },
            { _id: "bs2", title: "میکاپ لایت و نچرال عروس و همراه", metric: "از ۴,۵۰۰,۰۰۰ تومان", subtitle: "استفاده از برندهای شارلوت تیلبری و دیور" },
            { _id: "bs3", title: "فیشال عمیق پوست و هیدرودرمی VIP", metric: "۱,۹۵۰,۰۰۰ تومان", subtitle: "تحلیل دیجیتال پوست پیش از شروع" },
          ],
        },
      },
      {
        id: "bea5",
        widgetType: "arka-footer",
        settings: {
          brand_name: "خانه زیبایی آرکا",
          phone: "۰۲۱-۲۲۶۶۱۸۹۰",
          footer_bg: "#1A0F14",
          footer_text: "#F4EBDD",
          accent_color: "#E8546B",
          about_text: "تهران، الهیه، فرشته، ساختمان آتلیه آرکا · همه‌روزه ۱۰ الی ۲۰ با وقت قبلی",
        },
      },
    ]),

    gold: wrapElementorTemplate("طلا و جواهری آرکا (تالار لاجوردی)", [
      {
        id: "gld1",
        widgetType: "arka-header",
        settings: {
          demo_theme: "gold",
          show_promo: "yes",
          promo_text: "نرخ آنلاین طلای ۱۸ عیار: ۶,۴۲۰,۰۰۰ تومان · فاکتور رسمی با مهر و عیارسنجی آزمایشگاهی",
          promo_bg: "#C9A24B",
          promo_color: "#081C26",
          logo_text: "دارالضرب و جواهری آرکا",
          logo_sub: "ROYAL MAISON",
          show_search: "",
          cta_text: "محاسبه‌گر فاکتور",
          cta_url: { url: "#tools" },
          header_bg: "#081C26",
          header_text: "#F5EFE2",
          cta_bg: "#C9A24B",
          cta_color: "#081C26",
        },
      },
      {
        id: "gld2",
        widgetType: "arka-hero",
        settings: {
          demo_theme: "gold",
          kicker: "زرگری اصیل ایرانی · عیار ۱۸ و ۲۱",
          headline: "آفرینش زر و گوهر با شناسنامه اصالت و اجرت شفاف",
          subtitle: "هر قطعه جواهر با تاییدیه آزمایشگاه ری‌گیری و قابلیت تعویض همیشگی در تالار آرکا عرضه می‌شود.",
          hero_image: { url: "gold_hero_craft_1796300285599.jpg" },
          box_bg: "#06141B",
          box_text: "#F5EFE2",
          kicker_color: "#C9A24B",
          buttons: [
            { _id: "gb1", text: "مشاهده گالری آثار", url: { url: "#products" }, bg_color: "#C9A24B", text_color: "#081C26", border_color: "transparent", radius: 0 },
            { _id: "gb2", text: "محاسبه دقیق فاکتور", url: { url: "#tools" }, bg_color: "transparent", text_color: "#F5EFE2", border_color: "#C9A24B", radius: 0 },
          ],
        },
      },
      {
        id: "gld3",
        widgetType: "arka-woo-products",
        settings: {
          section_title: "تخت جواهرات و سرویس‌های فاخر",
          card_variant: "gold",
          layout_mode: "grid",
          columns: 3,
          data_source: "hybrid",
          btn_bg: "#C9A24B",
          btn_color: "#081C26",
          price_color: "#C9A24B",
          items: [
            { _id: "gp1", title: "سرویس کامل فیروزه نیشابوری و طلا ۱۸ عیار", brand_or_cat: "وزن خالص: ۲۴.۲ گرم", price: 184500000, image: { url: "gold_bridal_parure_1796300285414.jpg" }, btn_text: "مشاهده شناسنامه اثر" },
            { _id: "gp2", title: "النگو آینه‌ای تراش دست‌ساز", brand_or_cat: "وزن خالص: ۸.۸ گرم", price: 64200000, image: { url: "gold_hero_craft_1796300285599.jpg" }, btn_text: "مشاهده شناسنامه اثر" },
            { _id: "gp3", title: "تک‌نگین سولیتر برلیان تراش برلیان", brand_or_cat: "وزن خالص: ۴.۶ گرم", price: 48900000, image: { url: "gold_bridal_parure_1796300285414.jpg" }, btn_text: "مشاهده شناسنامه اثر" },
          ],
        },
      },
      {
        id: "gld4",
        widgetType: "arka-interactive-tools",
        settings: {
          tool_type: "gold_calculator",
          title: "محاسبه‌گر شفاف فاکتور اتحادیه طلا و جواهر",
          subtitle: "وزن، عیار و درصد اجرت را تغییر دهید تا تفکیک طلای خام، اجرت و مالیات فوراً محاسبه شود.",
          box_bg: "#06141B",
          box_text: "#F5EFE2",
          accent_color: "#C9A24B",
          gold_base_price: 6420000,
        },
      },
      {
        id: "gld5",
        widgetType: "arka-footer",
        settings: {
          brand_name: "جواهری و زرگری آرکا",
          phone: "۰۲۱-۲۲۰۴۱۱۸۸",
          footer_bg: "#040E13",
          footer_text: "#F5EFE2",
          accent_color: "#C9A24B",
          about_text: "تهران، بازار بزرگ طلا و جواهر و شعبه زعفرانیه · دارای پروانه کسب رسمی اتحادیه",
        },
      },
    ]),

    pharmacy: wrapElementorTemplate("داروخانه و کلینیک آرکا", [
      {
        id: "phr1",
        widgetType: "arka-header",
        settings: {
          demo_theme: "pharmacy",
          show_promo: "yes",
          promo_text: "داروخانه شبانه‌روزی و کلینیک تخصصی آرکا · ارسال سردخانه‌ای و تاییدیه سازمان غذا و دارو",
          promo_bg: "#0F6E5B",
          promo_color: "#FFFFFF",
          logo_text: "داروخانه آنلاین آرکا",
          logo_sub: "CLINICAL CARE",
          show_search: "yes",
          search_placeholder: "جستجوی مکمل، کد IRC، ویتامین یا محصول مراقبت پوست...",
          cta_text: "ثبت نسخه الکترونیک",
          cta_url: { url: "#tools" },
          header_bg: "#FFFFFF",
          header_text: "#0A352C",
          cta_bg: "#0F6E5B",
          cta_color: "#FFFFFF",
        },
      },
      {
        id: "phr2",
        widgetType: "arka-hero",
        settings: {
          demo_theme: "pharmacy",
          kicker: "تحت نظارت داروساز مسئول فنی",
          headline: "دسترسی مطمئن به مکمل‌های دارویی، درموکازمتیک و نسخه‌های الکترونیک",
          subtitle: "هر محصول دارای کد اصالت IRC و نگهداری در زنجیره دمای استاندارد ۲ تا ۸ درجه است.",
          hero_image: { url: "pharmacy_hero_botanical_1796300285529.jpg" },
          box_bg: "#E6F3EF",
          box_text: "#0A352C",
          kicker_color: "#0F6E5B",
          buttons: [
            { _id: "pb1", text: "ثبت فوری کد نسخه", url: { url: "#tools" }, bg_color: "#0F6E5B", text_color: "#FFFFFF", border_color: "transparent", radius: 10 },
            { _id: "pb2", text: "مکمل‌ها و ویتامین‌ها", url: { url: "#products" }, bg_color: "#FFFFFF", text_color: "#0A352C", border_color: "#0F6E5B", radius: 10 },
          ],
        },
      },
      {
        id: "phr3",
        widgetType: "arka-woo-products",
        settings: {
          section_title: "مکمل‌های تخصصی و مراقبت بالینی (دارای کد IRC)",
          card_variant: "pharmacy",
          layout_mode: "grid",
          columns: 4,
          data_source: "hybrid",
          btn_bg: "#0F6E5B",
          btn_color: "#FFFFFF",
          price_color: "#0A352C",
          items: [
            { _id: "pp1", title: "کپسول امگا-۳ بدون جیوه ۱۰۰۰ میلی‌گرم", brand_or_cat: "قلب و عروق", irc_or_badge: "IRC: 1228049", price: 690000, old_price: 760000, discount_pct: 9, image: { url: "pharmacy_supplements_bottle_1796303328285.jpg" }, btn_text: "افزودن به نسخه/سبد" },
            { _id: "pp2", title: "قرص منیزیم گلیسینات + ویتامین B6", brand_or_cat: "آرامش اعصاب", irc_or_badge: "IRC: 4820193", price: 540000, image: { url: "pharmacy_hero_botanical_1796300285529.jpg" }, btn_text: "افزودن به نسخه/سبد" },
            { _id: "pp3", title: "شربت تقویت ایمنی کودکان زینک + C", brand_or_cat: "اطفال", irc_or_badge: "IRC: 9931024", price: 380000, image: { url: "pharmacy_supplements_bottle_1796303328285.jpg" }, btn_text: "افزودن به نسخه/سبد" },
            { _id: "pp4", title: "کرم ترمیم‌کننده سیکاپلاست B5", brand_or_cat: "پوست حساس", irc_or_badge: "IRC: 7742100", price: 920000, image: { url: "pharmacy_hero_botanical_1796300285529.jpg" }, btn_text: "افزودن به نسخه/سبد" },
          ],
        },
      },
      {
        id: "phr4",
        widgetType: "arka-interactive-tools",
        settings: {
          tool_type: "pharmacy_rx",
          title: "میز پذیرش نسخه الکترونیک",
          subtitle: "کد ملی و کد رهگیری ۵ رقمی نسخه خود را برای بررسی داروساز وارد کنید.",
          box_bg: "#FFFFFF",
          box_text: "#0A352C",
          accent_color: "#0F6E5B",
        },
      },
      {
        id: "phr5",
        widgetType: "arka-footer",
        settings: {
          brand_name: "داروخانه و کلینیک آرکا",
          phone: "۰۲۱-۸۸۷۷۹۰۹۰",
          footer_bg: "#0A352C",
          footer_text: "#E6F3EF",
          accent_color: "#34D399",
          disclaimer: "تذکر: توصیه‌های مندرج در وب‌سایت جنبه اطلاع‌رسانی دارند و جایگزین معاینه پزشک نیستند.",
        },
      },
    ]),

    cafe: wrapElementorTemplate("کافه و رُستری تخصصی آرکا", [
      {
        id: "caf1",
        widgetType: "arka-header",
        settings: {
          demo_theme: "cafe",
          show_promo: "yes",
          promo_text: "برشته‌کاری تازه سه‌شنبه‌ها · ارسال رایگان دانه‌های تک‌خاستگاه ظرف ۲۴ ساعت",
          promo_bg: "#243A2E",
          promo_color: "#FAF7F2",
          logo_text: "رُستری و کافه آرکا",
          logo_sub: "ROASTERY JOURNAL",
          show_search: "",
          cta_text: "منوی کافه",
          cta_url: { url: "#menu" },
          header_bg: "#FAF7F2",
          header_text: "#243A2E",
          cta_bg: "#3E271E",
          cta_color: "#FAF7F2",
        },
      },
      {
        id: "caf2",
        widgetType: "arka-hero",
        settings: {
          demo_theme: "cafe",
          kicker: "تک‌خاستگاه‌های برشته‌شده در دسته کوچک",
          headline: "عطر کاکائو، ترنج و رُست صبحگاهی روی کاغذ کتان",
          subtitle: "خرید دانه قهوه تخصصی با تاریخ دقیق رُست، آسیاب سفارشی برای اسپرسو یا V60 و منوی روز کافه.",
          hero_image: { url: "cafe_roastery_hero_1796301879978.jpg" },
          box_bg: "#F2ECE1",
          box_text: "#243A2E",
          kicker_color: "#8C6239",
          buttons: [
            { _id: "cb1", text: "خرید دانه تازه‌رُست", url: { url: "#products" }, bg_color: "#243A2E", text_color: "#FAF7F2", border_color: "transparent", radius: 4 },
            { _id: "cb2", text: "مشاهده منوی کافه", url: { url: "#menu" }, bg_color: "transparent", text_color: "#243A2E", border_color: "#243A2E", radius: 4 },
          ],
        },
      },
      {
        id: "caf3",
        widgetType: "arka-woo-products",
        settings: {
          section_title: "پاکت‌های دانه قهوه و چای تخصصی (با شاخص نقطه‌ای طعم)",
          card_variant: "cafe",
          layout_mode: "grid",
          columns: 3,
          data_source: "hybrid",
          btn_bg: "#243A2E",
          btn_color: "#FAF7F2",
          price_color: "#3E271E",
          items: [
            { _id: "cp1", title: "دانه اتیوپی یرگاچف (۲۵۰ گرم)", brand_or_cat: "یاس، بلوبری و ترنج", tasting_dots: 3, price: 680000, image: { url: "cafe_coffee_bags_1796303328098.jpg" }, btn_text: "انتخاب آسیاب و خرید" },
            { _id: "cp2", title: "دانه کلمبیا سوپرمو (۲۵۰ گرم)", brand_or_cat: "کارامل، فندق و کاکائو", tasting_dots: 4, price: 620000, image: { url: "cafe_roastery_hero_1796301879978.jpg" }, btn_text: "انتخاب آسیاب و خرید" },
            { _id: "cp3", title: "بلند اختصاصی اسپرسو آرکا (۵۰۰ گرم)", brand_or_cat: "فول‌بادی شکلات تلخ", tasting_dots: 5, price: 980000, image: { url: "cafe_coffee_bags_1796303328098.jpg" }, btn_text: "انتخاب آسیاب و خرید" },
          ],
        },
      },
      {
        id: "caf4",
        widgetType: "arka-editorial-list",
        settings: {
          section_title: "منوی خط‌نقطه‌ای امروز کافه",
          list_style: "cafe-dotted-menu",
          bg_color: "#FFFFFF",
          text_color: "#243A2E",
          items: [
            { _id: "cm1", title: "V60 تک‌خاستگاه سرد یا گرم", metric: "۱۹۵,۰۰۰ تومان", subtitle: "اتیوپی واش‌د با اسیدیته لطیف" },
            { _id: "cm2", title: "اسپرسو دبل اسپشالیتی", metric: "۱۱۵,۰۰۰ تومان", subtitle: "عصاره‌گیری با نسبت ۱:۲ در ۲۸ ثانیه" },
            { _id: "cm3", title: "کروسان بادام و کره فرانسوی", metric: "۱۶۰,۰۰۰ تومان", subtitle: "پخت تازه صبحگاهی" },
          ],
        },
      },
      {
        id: "caf5",
        widgetType: "arka-footer",
        settings: {
          brand_name: "کافه و رُستری آرکا",
          phone: "۰۲۱-۶۶۴۸۹۱۲۰",
          footer_bg: "#243A2E",
          footer_text: "#FAF7F2",
          accent_color: "#D9B382",
          about_text: "تهران، خیابان انقلاب، کوچه دانشگاه، پلاک ۴ · همه‌روزه از ۸ صبح الی ۲۲",
        },
      },
    ]),
  };
}

export function getWpTemplatesAndImporter(): Record<string, string> {
  const templates = getElementorTemplateMap();

  const files: Record<string, string> = {
    "templates/elementor/cosmetics.json": templates.cosmetics,
    "templates/elementor/digital.json": templates.digital,
    "templates/elementor/beauty.json": templates.beauty,
    "templates/elementor/gold.json": templates.gold,
    "templates/elementor/pharmacy.json": templates.pharmacy,
    "templates/elementor/cafe.json": templates.cafe,

    "inc/demo-importer.php": `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

add_action( 'admin_menu', function() {
  add_theme_page(
    'درون‌ریزی دموهای آرکا و المنتور',
    'دموهای آرکا (المنتور)',
    'manage_options',
    'arka-demo-importer',
    'arka_render_demo_importer_page'
  );
} );

function arka_sideload_local_image( $filename, $post_id = 0 ) {
  $src = ARKA_THEME_DIR . '/assets/images/' . sanitize_file_name( $filename );
  if ( ! file_exists( $src ) ) { return 0; }
  $contents = file_get_contents( $src );
  $upload = wp_upload_bits( basename( $src ), null, $contents );
  if ( ! empty( $upload['error'] ) ) { return 0; }
  $wp_filetype = wp_check_filetype( $upload['file'], null );
  $attachment = array(
    'post_mime_type' => $wp_filetype['type'],
    'post_title'     => sanitize_file_name( pathinfo( $filename, PATHINFO_FILENAME ) ),
    'post_content'   => '',
    'post_status'    => 'inherit',
  );
  $attach_id = wp_insert_attachment( $attachment, $upload['file'], $post_id );
  require_once ABSPATH . 'wp-admin/includes/image.php';
  $attach_data = wp_generate_attachment_metadata( $attach_id, $upload['file'] );
  wp_update_attachment_metadata( $attach_id, $attach_data );
  return $attach_id;
}

function arka_seed_demo_woo_products() {
  if ( ! class_exists( 'WC_Product_Simple' ) ) { return 0; }
  $samples = array(
    array( 'سرم نیاسینامید ۱۰٪ آرکا', 1180000, 1420000, 'cosmetics_skincare_dropper_1796303325499.jpg' ),
    array( 'رژ لب مخملی ولوت مات آرکا', 980000, 1250000, 'cosmetics_makeup_kit_1796303326826.jpg' ),
    array( 'مک‌بوک پرو ۱۴ اینچ M4 Pro', 118500000, 124000000, 'digital_light_laptop_1796301877367.jpg' ),
    array( 'سرویس فیروزه نیشابور ۱۸ عیار', 184500000, 0, 'gold_bridal_parure_1796300285414.jpg' ),
    array( 'کپسول امگا-۳ بدون جیوه (IRC)', 690000, 760000, 'pharmacy_supplements_bottle_1796303328285.jpg' ),
    array( 'دانه قهوه تک‌خاستگاه اتیوپی', 680000, 0, 'cafe_coffee_bags_1796303328098.jpg' ),
  );
  $created = 0;
  foreach ( $samples as $row ) {
    $product = new WC_Product_Simple();
    $product->set_name( $row[0] );
    $product->set_regular_price( $row[2] > 0 ? $row[2] : $row[1] );
    if ( $row[2] > 0 ) {
      $product->set_sale_price( $row[1] );
    }
    $product->set_status( 'publish' );
    $pid = $product->save();
    $thumb_id = arka_sideload_local_image( $row[3], $pid );
    if ( $thumb_id ) {
      $product->set_image_id( $thumb_id );
      $product->save();
    }
    $created++;
  }
  return $created;
}

function arka_render_demo_importer_page() {
  if ( ! current_user_can( 'manage_options' ) ) { return; }

  $demos = array(
    'cosmetics' => array( 'آرکا بیوتی استور (لوازم آرایشی)', 'سواچ رنگ زنده، روتین‌ساز پوست و برندهای جهانی', 'cosmetics_hero_editorial_1796303326874.jpg' ),
    'digital'   => array( 'آرکا مال دیجیتال (تکنولوژی روشن)', 'کارت ۴ خطی لپ‌تاپ، اقساط و مجله فناوری', 'digital_hero_flagship_1796300285694.jpg' ),
    'beauty'    => array( 'خانه زیبایی آرکا (آتلیه مدرن)', 'قاب قوس‌دار، مقایسه قبل و بعد و جدول تعرفه خدمات', 'beauty_hero_editorial_1796300285100.jpg' ),
    'gold'      => array( 'طلا و جواهری آرکا (تالار لاجوردی)', 'طراحی موزه لاجوردی/طلایی با محاسبه‌گر شفاف اتحادیه', 'gold_hero_craft_1796300285599.jpg' ),
    'pharmacy'  => array( 'داروخانه و کلینیک آرکا', 'ثبت نسخه الکترونیک و محصولات با کد اصالت IRC', 'pharmacy_hero_botanical_1796300285529.jpg' ),
    'cafe'      => array( 'کافه و رُستری تخصصی آرکا', 'پاکت‌های قهوه با شاخص نقطه‌ای و منوی خط‌نقطه‌ای', 'cafe_roastery_hero_1796301879978.jpg' ),
  );

  $notice = '';
  $created_page_id = 0;

  if ( isset( $_POST['arka_import_key'] ) && check_admin_referer( 'arka_import_demo_nonce' ) ) {
    $key = sanitize_key( $_POST['arka_import_key'] );
    $json_path = ARKA_THEME_DIR . '/templates/elementor/' . $key . '.json';
    if ( isset( $demos[ $key ] ) && file_exists( $json_path ) ) {
      $decoded = json_decode( file_get_contents( $json_path ), true );
      $page_id = wp_insert_post( array(
        'post_title'  => $demos[ $key ][0],
        'post_status' => 'publish',
        'post_type'   => 'page',
      ) );
      if ( $page_id && ! is_wp_error( $page_id ) ) {
        update_post_meta( $page_id, '_wp_page_template', 'page-elementor-canvas.php' );
        update_post_meta( $page_id, '_elementor_edit_mode', 'builder' );
        update_post_meta( $page_id, '_elementor_template_type', 'wp-page' );
        update_post_meta( $page_id, '_elementor_version', '3.24.0' );
        update_post_meta( $page_id, '_elementor_data', wp_slash( wp_json_encode( $decoded['content'] ) ) );

        if ( class_exists( '\\\\Elementor\\\\Plugin' ) ) {
          \\\\Elementor\\\\Plugin::$instance->files_manager->clear_cache();
        }
        if ( ! empty( $_POST['set_home'] ) ) {
          update_option( 'show_on_front', 'page' );
          update_option( 'page_on_front', $page_id );
        }
        $woo_msg = '';
        if ( ! empty( $_POST['seed_woo'] ) ) {
          $n = arka_seed_demo_woo_products();
          $woo_msg = ' و ' . $n . ' محصول در ووکامرس ساخته شد';
        }
        $created_page_id = $page_id;
        $notice = 'دموی «' . esc_html( $demos[ $key ][0] ) . '» با موفقیت به عنوان برگه المنتور ساخته شد' . $woo_msg . '.';
      }
    }
  }
  ?>
  <div class="wrap" dir="rtl" style="font-family:Vazirmatn,Tahoma,sans-serif;">
    <h1 style="font-weight:900;margin-bottom:8px;">درون‌ریزی یک‌کلیکی دموهای آرکا (کاملاً قابل ویرایش در المنتور)</h1>
    <p style="color:#52525b;">هر دمو به صورت مستقل روی یک برگه با ویجت‌های اختصاصی المنتور چیده می‌شود تا بتوانید جای هر بخش، دکمه، رنگ و متن را آزادانه تغییر دهید.</p>

    <?php if ( $notice ) : ?>
      <div class="notice notice-success is-dismissible" style="padding:14px;">
        <strong><?php echo esc_html( $notice ); ?></strong>
        <?php if ( $created_page_id ) : ?>
          <div style="margin-top:10px;display:flex;gap:10px;">
            <a class="button button-primary" href="<?php echo esc_url( admin_url( 'post.php?post=' . $created_page_id . '&action=elementor' ) ); ?>">ویرایش با المنتور ←</a>
            <a class="button" href="<?php echo esc_url( get_permalink( $created_page_id ) ); ?>" target="_blank">مشاهده صفحه</a>
          </div>
        <?php endif; ?>
      </div>
    <?php endif; ?>

    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:20px;margin-top:20px;">
      <?php foreach ( $demos as $key => $info ) : ?>
        <form method="post" style="background:#fff;border:1px solid #d4d4d8;border-radius:14px;overflow:hidden;padding:18px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <?php wp_nonce_field( 'arka_import_demo_nonce' ); ?>
          <input type="hidden" name="arka_import_key" value="<?php echo esc_attr( $key ); ?>">
          <div>
            <img src="<?php echo esc_url( ARKA_THEME_URI . '/assets/images/' . $info[2] ); ?>" style="width:100%;height:170px;object-fit:cover;border-radius:10px;margin-bottom:12px;">
            <h2 style="margin:0 0 6px;font-size:16px;font-weight:800;"><?php echo esc_html( $info[0] ); ?></h2>
            <p style="margin:0;color:#52525b;font-size:12px;line-height:1.7;"><?php echo esc_html( $info[1] ); ?></p>
          </div>
          <div style="border-top:1px solid #f4f4f5;padding-top:12px;display:flex;flex-direction:column;gap:8px;">
            <label style="font-size:12px;"><input type="checkbox" name="set_home" value="1" checked> تنظیم به عنوان صفحه اصلی سایت</label>
            <label style="font-size:12px;"><input type="checkbox" name="seed_woo" value="1"> افزودن محصولات نمونه به ووکامرس</label>
            <button type="submit" class="button button-primary" style="width:100%;padding:6px;height:auto;font-weight:700;">درون‌ریزی این دمو در المنتور</button>
          </div>
        </form>
      <?php endforeach; ?>
    </div>
  </div>
  <?php
}
`,
  };

  return files;
}
