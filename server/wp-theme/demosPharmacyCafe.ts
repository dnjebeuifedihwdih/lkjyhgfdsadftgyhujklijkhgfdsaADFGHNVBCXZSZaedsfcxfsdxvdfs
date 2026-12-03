import {
  ElementorNode,
  box,
  gap,
  container,
  innerContainer,
  sectionWrapper,
  customWidget,
  nativeHeading,
  nativeText,
  nativeButton,
  nativeImage,
  nativeAccordion,
  serializeTemplate,
} from "./elementorSchema";

export function buildPharmacyTemplate(): string {
  const bg = "#F7FAF9";

  const dispatchSteps = [
    { num: "۰۱", title: "ثبت کد رهگیری یا تصویر نسخه", desc: "ارسال محرمانه نسخه الکترونیک بیمه یا نسخه کاغذی" },
    { num: "۰۲", title: "کنترل فنی توسط دکتر داروساز", desc: "بررسی دوز مصرف، تداخلات احتمالی و موجودی انبار" },
    { num: "۰۳", title: "پلمب امنیتی و زنجیره سرد", desc: "بسته‌بندی با برچسب کنترل اصالت و آیس‌پک برای اقلام یخچالی" },
    { num: "۰۴", title: "تحویل همراه با راهنمای چاپ‌شده", desc: "چاپ خوانای زمان‌بندی مصرف به زبان فارسی روی هر جعبه" },
  ];

  const scientificNotes = [
    {
      tag: "مراقبت پوست",
      time: "۴ دقیقه مطالعه",
      title: "چگونه یک روتین پوستی استاندارد و کم‌هزینه بسازیم؟",
      desc: "شوینده غیرصابونی، مرطوب‌کننده سد محافظ و ضدآفتاب با SPF واقعی، سه پایه علمی مراقبت روزانه هستند.",
    },
    {
      tag: "ایمنی دارو",
      time: "۳ دقیقه مطالعه",
      title: "اشتباهات رایج در نگهداری داروهای خانگی و یخچالی",
      desc: "کمد حمام و بالای اجاق آشپزخانه به دلیل بخار و نوسان حرارت، اثربخشی قرص‌ها و شربت‌ها را کاهش می‌دهد.",
    },
    {
      tag: "بهداشت تنفسی",
      time: "۵ دقیقه مطالعه",
      title: "آلرژی فصلی و اقدامات غیر دارویی برای تنفس راحت‌تر",
      desc: "شست‌وشوی منظم مجرای بینی با سرم ایزوتونیک و فیلتر کردن هوای اتاق خواب پیش از خواب توصیه می‌شود.",
    },
  ];

  const nodes: ElementorNode[] = [
    // 1. Header w/ Ministry license bar
    sectionWrapper(
      "#FFFFFF",
      customWidget("arka-header", {
        demo_theme: "pharmacy",
        show_promo: "yes",
        promo_text: "پروانه رسمی وزارت بهداشت: ۱۴۰۵-۸۸۴۱۲",
        promo_extra_1: "دکتر نوشین فرهادی · داروساز مسئول فنی · نظام پزشکی ۴۹۱۲۰",
        promo_extra_2: "اورژانس: ۱۱۵ | شبانه‌روزی (۰۸ تا ۲۳:۳۰)",
        promo_bg: "#0A352C",
        promo_color: "#FFFFFF",
        logo_text: "داروخانه و کلینیک سلامت آرکا",
        show_account: "yes",
        account_text: "ابزارهای بالینی",
        account_url: { url: "#pharmacy-tools" },
        show_cart: "yes",
        cta_text: "سبد سفارش",
        header_bg: "#FFFFFF",
        header_text: "#0A352C",
        accent_color: "#0F6E5B",
        cta_bg: "#0F6E5B",
        cta_color: "#FFFFFF",
        menu_items: [
          { _id: "pm1", label: "ارسال نسخه", url: { url: "#pharmacy-rx" } },
          { _id: "pm2", label: "کاتالوگ دارویی", url: { url: "#pharmacy-catalog" } },
          { _id: "pm3", label: "دستیار سلامت", url: { url: "#pharmacy-tools" } },
          { _id: "pm4", label: "یادداشت علمی", url: { url: "#pharmacy-notes" } },
          { _id: "pm5", label: "سوالات متداول", url: { url: "#pharmacy-faq" } },
        ],
      }),
      0
    ),

    // 2. NATIVE Pharmacy Clinical Hero Container (with Live Clinical Search Widget)
    container(
      {
        _element_id: "pharmacy-hero",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(40, 20, 40, 20),
        flex_direction: "row",
        flex_wrap: "wrap",
        flex_align_items: "center",
        flex_justify_content: "space-between",
        flex_gap: gap(32),
      },
      [
        // Copy Column (RIGHT)
        innerContainer(
          {
            width: { unit: "%", size: 55 },
            width_tablet: { unit: "%", size: 100 },
            width_mobile: { unit: "%", size: 100 },
            flex_direction: "column",
            flex_gap: gap(18),
            padding: box(0, 0, 0, 0, "px", true),
          },
          [
            nativeHeading({
              title: "تاییدشده تی‌تک (TTAC) · پروانه ۱۴۰۵-۸۸۴۱۲",
              tag: "span",
              color: "#0F6E5B",
              bg: "#E6F3EF",
              borderColor: "rgba(15,110,91,0.28)",
              borderWidth: 1,
              radius: 999,
              pad: [6, 14, 6, 14],
              size: 12,
              weight: "800",
              cssClass: "arka-inline-w",
            }),
            nativeHeading({
              title: "پشتیبانی بالینی، دقیق و سریع دارویی",
              tag: "h1",
              color: "#0A352C",
              size: 48,
              sizeMobile: 32,
              weight: "900",
              lineHeight: 1.18,
            }),
            nativeText({
              html: `<p style="margin:0;opacity:0.84;line-height:1.9;">ارزیابی و آماده‌سازی نسخه زیر نظر مستقیم داروساز مسئول فنی، کنترل اصالت بارکد تی‌تک (TTAC) و ارسال بهداشتی با زنجیره سرد.</p>`,
              color: "#0A352C",
              size: 15,
            }),
            // Interactive Clinical Search Dropdown Widget
            customWidget("arka-showcase-sections", {
              section_mode: "pharmacy-clinical-search",
              kicker: "جستجو",
              title: "جستجوی ضدآفتاب، مکمل، سرم یا کد IRC...",
              subtitle: "فلوئید ضدآفتاب SPF50|سافت‌ژل امگا ۳ بدون بو|سرم بالینی هیالورونیک|لوسیون ملایم کودک|پماد موضعی ترمیم پوست",
              accent_main: "#0F6E5B",
            }),
            innerContainer(
              {
                flex_direction: "row",
                flex_wrap: "wrap",
                flex_gap: gap(12),
                padding: box(4, 0, 0, 0),
              },
              [
                nativeButton({
                  text: "ثبت نسخه الکترونیک",
                  url: "#pharmacy-rx",
                  bg: "#0F6E5B",
                  color: "#FFFFFF",
                  radius: 10,
                  pad: [13, 24, 13, 24],
                  size: 13,
                  cssClass: "arka-inline-w",
                }),
                nativeButton({
                  text: "مشاهده کاتالوگ IRC",
                  url: "#pharmacy-catalog",
                  bg: "#FFFFFF",
                  color: "#0A352C",
                  borderColor: "#0F6E5B",
                  borderWidth: 1,
                  radius: 10,
                  pad: [13, 24, 13, 24],
                  size: 13,
                  cssClass: "arka-inline-w",
                }),
              ]
            ),
          ]
        ),

        // Framed Cold-Chain Visual Column (LEFT)
        innerContainer(
          {
            width: { unit: "%", size: 41 },
            width_tablet: { unit: "%", size: 100 },
            width_mobile: { unit: "%", size: 100 },
            background_background: "classic",
            background_color: "#FFFFFF",
            border_border: "solid",
            border_width: box(1, 1, 1, 1, "px", true),
            border_color: "rgba(10,53,44,0.16)",
            border_radius: box(18, 18, 18, 18, "px", true),
            padding: box(10, 10, 10, 10, "px", true),
            flex_direction: "column",
            flex_gap: gap(10),
          },
          [
            nativeImage({
              filename: "pharmacy_hero_botanical_1796300285529.jpg",
              heightPx: 340,
              radius: 14,
            }),
            innerContainer(
              {
                flex_direction: "row",
                flex_wrap: "wrap",
                flex_justify_content: "space-between",
                flex_align_items: "center",
                padding: box(4, 6, 4, 6),
              },
              [
                nativeText({
                  html: `<p style="margin:0;font-weight:700;">تحویل بهداشتی زنجیره سرد (۲ تا ۸°C) زیر ۴۵ دقیقه</p>`,
                  color: "#0A352C",
                  size: 12,
                }),
                nativeHeading({
                  title: "IRC + TTAC VERIFIED",
                  tag: "span",
                  color: "#0F6E5B",
                  fontFamily: "JetBrains Mono",
                  size: 10,
                  weight: "700",
                  cssClass: "arka-inline-w",
                }),
              ]
            ),
          ]
        ),
      ]
    ),

    // 3. Clinical Education Stories
    sectionWrapper(
      "#E6F3EF",
      customWidget("arka-stories", {
        section_title: "آموزش دارویی و نکات زنجیره سرد",
        section_subtitle: "توصیه‌های بالینی دکتر نوشین فرهادی",
        section_bg: "#E6F3EF",
        text_color: "#0A352C",
        ring_color: "#0F6E5B",
        stories: [
          { _id: "ps1", title: "زمان‌بندی مکمل", cover: { url: "pharmacy_supplements_bottle_1796303328285.jpg" }, slide_sub: "توصیه آموزشی دکتر فرهادی", caption: "جذب املاحی مانند آهن و کلسیم هنگام مصرف هم‌زمان کاهش می‌یابد؛ فاصله دست‌کم دو ساعته به جذب بهتر کمک می‌کند.", cta_text: "بررسی تداخلات آموزشی", cta_url: { url: "#pharmacy-tools" } },
          { _id: "ps2", title: "محافظت آفتاب", cover: { url: "cosmetics_skincare_dropper_1796303325499.jpg" }, slide_sub: "مراقبت روزانه سد دفاعی پوست", caption: "حتی در روزهای نیمه‌ابری، استفاده از مقدار استاندارد دو بند انگشت ضدآفتاب فلوئیدی برای صورت و گردن توصیه می‌شود.", cta_text: "مشاهده محصولات پوستی", cta_url: { url: "#pharmacy-catalog" } },
          { _id: "ps3", title: "زنجیره سرد", cover: { url: "pharmacy_hero_botanical_1796300285529.jpg" }, slide_sub: "دمای استاندارد ۲ تا ۸ درجه", caption: "اقلام یخچالی و ویال‌های حساس در جعبه‌های عایق دما همراه با آیس‌پک استاندارد ارسال می‌شوند.", cta_text: "ثبت نسخه آنلاین", cta_url: { url: "#pharmacy-rx" } },
        ],
      }),
      0
    ),

    // 4. Interactive Electronic Prescription Unlock Desk
    sectionWrapper(
      bg,
      customWidget("arka-interactive-tools", {
        section_id: "pharmacy-rx",
        tool_type: "pharmacy_rx",
        title: "میز پذیرش و تایید نسخه الکترونیک (تامین اجتماعی و سلامت)",
        subtitle: "برای ثبت اقلام نسخه‌ای کاتالوگ، کد ملی و کد رهگیری ۶ رقمی نسخه خود را وارد کنید تا قفل خرید باز شود.",
        section_bg: bg,
        box_bg: "#FFFFFF",
        box_text: "#0A352C",
        accent_color: "#0F6E5B",
      }),
      0
    ),

    // 5. Clinical Catalog w/ Rx Lock & IRC Tags
    sectionWrapper(
      bg,
      customWidget("arka-woo-products", {
        section_id: "pharmacy-catalog",
        section_kicker: "دارای برچسب اصالت سازمان غذا و دارو",
        section_title: "کاتالوگ دارویی، مکمل و درموکلینیک",
        data_source: "hybrid",
        woo_limit: 6,
        card_variant: "pharmacy-catalog",
        columns: 3,
        show_filters: "yes",
        filter_tabs_csv: "همه,پوست و آفتاب,مکمل و ویتامین,اقلام نسخه‌ای,مادر و کودک",
        section_bg: bg,
        text_color: "#0A352C",
        accent_color: "#0F6E5B",
        btn_bg: "#0F6E5B",
        btn_color: "#FFFFFF",
        price_color: "#0A352C",
        items: [
          { _id: "ph1", title: "فلوئید ضدآفتاب بی‌رنگ بسیار سبک SPF50", brand_or_cat: "پوست و آفتاب", subtitle: "درموکلینیک پاریس · ۵۰ میلی‌لیتر · مقاوم در برابر تعریق", shades_csv: "مناسب پوست‌های مختلط و چرب با جذب فوری و بدون ایجاد رد سفیدی.", irc_or_badge: "IRC-12280441", requires_rx: "", price: 540000, image: { url: "pharmacy_supplements_bottle_1796303328285.jpg" }, btn_text: "افزودن به سبد" },
          { _id: "ph2", title: "سافت‌ژل امگا ۳ خالص بدون بوی ماهی", brand_or_cat: "مکمل و ویتامین", subtitle: "نوتری‌مد سوئیس · ۶۰ عدد سافت‌ژل · EPA 180 / DHA 120", shades_csv: "تصفیه‌شده در چند مرحله برای حذف فلزات سنگین جهت پشتیبانی از قلب.", irc_or_badge: "IRC-44901285", requires_rx: "", price: 680000, image: { url: "pharmacy_supplements_bottle_1796303328285.jpg" }, btn_text: "افزودن به سبد" },
          { _id: "ph3", title: "پماد موضعی تخصصی ترمیم و التهاب پوستی", brand_or_cat: "اقلام نسخه‌ای", subtitle: "درم‌اکسپرت کلینیکال · تیوب ۳۰ گرم · مصرف طبق تجویز", shades_csv: "تحویل تنها پس از بارگذاری تصویر یا کد رهگیری معتبر نسخه پزشک.", irc_or_badge: "IRC-77120934", requires_rx: "yes", price: 390000, image: { url: "pharmacy_hero_botanical_1796300285529.jpg" }, btn_text: "ثبت نسخه برای خرید" },
          { _id: "ph4", title: "لوسیون مرطوب‌کننده ملایم کودک و نوزاد", brand_or_cat: "مادر و کودک", subtitle: "پدیاتریا کر · ۲۵۰ میلی‌لیتر · ضدحساسیت و فاقد عطر", shades_csv: "فرمولاسیون فاقد پارابن و اسانس با عصاره کلوئیدی جو دوسر و بابونه.", irc_or_badge: "IRC-33810519", requires_rx: "", price: 420000, image: { url: "pharmacy_hero_botanical_1796300285529.jpg" }, btn_text: "افزودن به سبد" },
          { _id: "ph5", title: "سرم بالینی هیالورونیک اسید ۲٪ + B5", brand_or_cat: "پوست و آفتاب", subtitle: "اسکین‌لب ژنو · ۳۰ میلی‌لیتر · شیشه قطره‌چکان استریل", shades_csv: "آبرسانی چندلایه مولکولی و کمک به بازسازی سد لیپیدی پوست‌های حساس.", irc_or_badge: "IRC-51903422", requires_rx: "", price: 760000, image: { url: "cosmetics_skincare_dropper_1796303325499.jpg" }, btn_text: "افزودن به سبد" },
          { _id: "ph6", title: "داروی تنظیم قند و متابولیسم (نسخه‌ای)", brand_or_cat: "اقلام نسخه‌ای", subtitle: "فارماکولوژی استاندارد · بسته ۳۰ عددی · نیازمند کد رهگیری", shades_csv: "مستلزم ثبت نسخه الکترونیک یا اسکن خوانای نسخه تاییدشده پزشک متخصص.", irc_or_badge: "IRC-90821147", requires_rx: "yes", price: 495000, image: { url: "pharmacy_supplements_bottle_1796303328285.jpg" }, btn_text: "ثبت نسخه برای خرید" },
        ],
      }),
      0
    ),

    // 6. Health Assistant Mini-Apps (Meds Reminder / BMI / Interactions)
    sectionWrapper(
      bg,
      customWidget("arka-interactive-tools", {
        section_id: "pharmacy-tools",
        tool_type: "pharmacy_miniapps",
        title: "دستیار سلامت و ایمنی مصرف دارو",
        subtitle: "ابزارهای کاربردی مدیریت ساعت دارو، محاسبه شاخص توده بدنی (BMI) و راهنمای تداخلات مکمل‌ها.",
        section_bg: bg,
        box_bg: "#FFFFFF",
        box_text: "#0A352C",
        accent_color: "#0F6E5B",
      }),
      0
    ),

    // 7. NATIVE Pharmacy 4-Step Cold-Chain Dispatch Timeline Container
    container(
      {
        _element_id: "pharmacy-dispatch",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: "#0A352C",
        padding: box(56, 20, 56, 20),
        flex_direction: "column",
        flex_gap: gap(28),
      },
      [
        innerContainer(
          { flex_direction: "column", flex_gap: gap(6), padding: box(0, 0, 0, 0, "px", true) },
          [
            nativeHeading({ title: "پروتکل چهارمرحله‌ای ایمنی و لجستیک", tag: "span", color: "#A7F3D0", size: 12, weight: "800" }),
            nativeHeading({ title: "از ثبت نسخه تا تحویل در دمای کنترل‌شده", tag: "h2", color: "#FFFFFF", size: 30, sizeMobile: 22, weight: "900" }),
          ]
        ),
        innerContainer(
          {
            flex_direction: "row",
            flex_wrap: "wrap",
            flex_justify_content: "space-between",
            flex_gap: gap(16),
            padding: box(0, 0, 0, 0, "px", true),
          },
          dispatchSteps.map((ds) =>
            innerContainer(
              {
                width: { unit: "%", size: 23.5 },
                width_tablet: { unit: "%", size: 48.5 },
                width_mobile: { unit: "%", size: 100 },
                background_background: "classic",
                background_color: "rgba(255,255,255,0.06)",
                border_border: "solid",
                border_width: box(1, 1, 1, 1, "px", true),
                border_color: "rgba(255,255,255,0.14)",
                border_radius: box(14, 14, 14, 14, "px", true),
                padding: box(22, 22, 22, 22, "px", true),
                flex_direction: "column",
                flex_gap: gap(10),
              },
              [
                nativeHeading({ title: ds.num, tag: "span", color: "#A7F3D0", fontFamily: "JetBrains Mono", size: 13, weight: "700" }),
                nativeHeading({ title: ds.title, tag: "h3", color: "#FFFFFF", size: 16, weight: "900" }),
                nativeText({ html: `<p style="margin:0;opacity:0.84;line-height:1.8;">${ds.desc}</p>`, color: "#FFFFFF", size: 13 }),
              ]
            )
          )
        ),
      ]
    ),

    // 8. NATIVE Pharmacy 3 Scientific Notes Cards Container
    container(
      {
        _element_id: "pharmacy-notes",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(42, 20, 28, 20),
        flex_direction: "column",
        flex_gap: gap(20),
      },
      [
        nativeHeading({
          title: "یادداشت‌های علمی داروساز مسئول فنی",
          tag: "h2",
          color: "#0A352C",
          size: 26,
          sizeMobile: 20,
          weight: "900",
        }),
        innerContainer(
          {
            flex_direction: "row",
            flex_wrap: "wrap",
            flex_justify_content: "space-between",
            flex_gap: gap(16),
            padding: box(0, 0, 0, 0, "px", true),
          },
          scientificNotes.map((sn) =>
            innerContainer(
              {
                width: { unit: "%", size: 32 },
                width_tablet: { unit: "%", size: 48.5 },
                width_mobile: { unit: "%", size: 100 },
                background_background: "classic",
                background_color: "#FFFFFF",
                border_border: "solid",
                border_width: box(1, 1, 1, 1, "px", true),
                border_color: "rgba(10,53,44,0.14)",
                border_radius: box(16, 16, 16, 16, "px", true),
                padding: box(22, 22, 22, 22, "px", true),
                flex_direction: "column",
                flex_gap: gap(12),
                css_classes: "arka-card-hover",
              },
              [
                innerContainer(
                  {
                    flex_direction: "row",
                    flex_justify_content: "space-between",
                    flex_align_items: "center",
                    padding: box(0, 0, 0, 0, "px", true),
                  },
                  [
                    nativeHeading({
                      title: sn.tag,
                      tag: "span",
                      color: "#0F6E5B",
                      bg: "#E6F3EF",
                      radius: 8,
                      pad: [4, 10, 4, 10],
                      size: 11,
                      weight: "800",
                      cssClass: "arka-inline-w",
                    }),
                    nativeText({ html: `<p style="margin:0;opacity:0.65;">${sn.time}</p>`, color: "#0A352C", size: 11 }),
                  ]
                ),
                nativeHeading({ title: sn.title, tag: "h3", color: "#0A352C", size: 15, weight: "900", lineHeight: 1.5 }),
                nativeText({ html: `<p style="margin:0;opacity:0.78;line-height:1.85;">${sn.desc}</p>`, color: "#0A352C", size: 12 }),
              ]
            )
          )
        ),
      ]
    ),

    // 9. NATIVE Elementor Accordion FAQ Section
    container(
      {
        _element_id: "pharmacy-faq",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(24, 20, 42, 20),
        flex_direction: "column",
        flex_gap: gap(16),
      },
      [
        nativeHeading({
          title: "پرسش‌های پرتکرار مراجعان",
          tag: "h2",
          color: "#0A352C",
          size: 24,
          weight: "900",
        }),
        nativeAccordion({
          titleColor: "#0A352C",
          titleBg: "#FFFFFF",
          activeColor: "#0F6E5B",
          contentBg: "#FFFFFF",
          contentColor: "#0A352C",
          borderColor: "rgba(10,53,44,0.16)",
          tabs: [
            {
              _id: "pf1",
              tab_title: "برای ثبت و تحویل اقلام نسخه‌ای چه اطلاعاتی لازم است؟",
              tab_content: "<p>کافی است تصویر واضح نسخه پزشک یا کد رهگیری ۶ رقمی نسخه الکترونیک را در فرم ارسال نسخه ثبت کنید تا دکتر داروساز موجودی و اصالت آن را بررسی کند.</p>",
            },
            {
              _id: "pf2",
              tab_title: "ارسال رایگان از چه مبلغی فعال می‌شود و چقدر زمان می‌برد؟",
              tab_content: "<p>برای سفارش‌های بالای ۱٬۲۰۰٬۰۰۰ تومان در محدوده شهر ارسال رایگان است و تحویل اکسپرس به طور میانگین زیر ۴۵ دقیقه انجام می‌شود.</p>",
            },
            {
              _id: "pf3",
              tab_title: "آیا پاسخگویی آنلاین داروساز جایگزین ویزیت پزشک است؟",
              tab_content: "<p>خیر؛ راهنمایی داروساز صرفاً جهت مصرف صحیح، شرایط نگهداری و آگاهی از تداخلات است و جایگزین معاینه و تشخیص پزشک معالج نمی‌شود.</p>",
            },
          ],
        }),
      ]
    ),

    // 10. NATIVE Pharmacy Dark Emerald Footer w/ License Card & Amber Disclaimer
    container(
      {
        _element_id: "footer",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: "#0A352C",
        border_border: "solid",
        border_width: box(1, 0, 0, 0),
        border_color: "rgba(255,255,255,0.12)",
        padding: box(48, 20, 48, 20),
        flex_direction: "column",
        flex_gap: gap(24),
      },
      [
        innerContainer(
          {
            flex_direction: "row",
            flex_wrap: "wrap",
            flex_justify_content: "space-between",
            flex_gap: gap(24),
            padding: box(0, 0, 0, 0, "px", true),
          },
          [
            innerContainer(
              {
                width: { unit: "%", size: 33 },
                width_mobile: { unit: "%", size: 100 },
                flex_direction: "column",
                flex_gap: gap(8),
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeHeading({ title: "داروخانه و کلینیک سلامت آرکا", tag: "h3", color: "#FFFFFF", size: 20, weight: "900" }),
                nativeText({
                  html: `<p style="margin:0 0 6px;opacity:0.84;">📍 تهران، خیابان شریعتی، بالاتر از میرداماد، نبش کوچه سرو، پلاک ۱۱۰</p><p style="margin:0;opacity:0.72;">همه‌روزه (حتی تعطیلات) · ۰۸:۰۰ تا ۲۳:۳۰</p>`,
                  color: "#FFFFFF",
                  size: 12,
                }),
              ]
            ),
            innerContainer(
              {
                width: { unit: "%", size: 36 },
                width_mobile: { unit: "%", size: 100 },
                background_background: "classic",
                background_color: "rgba(255,255,255,0.06)",
                border_border: "solid",
                border_width: box(1, 1, 1, 1, "px", true),
                border_color: "rgba(255,255,255,0.16)",
                border_radius: box(12, 12, 12, 12, "px", true),
                padding: box(16, 16, 16, 16, "px", true),
                flex_direction: "column",
                flex_gap: gap(6),
              },
              [
                nativeHeading({ title: "مسئولیت فنی و مجوز رسمی", tag: "div", color: "#A7F3D0", size: 12, weight: "800" }),
                nativeText({
                  html: `<p style="margin:0;line-height:1.85;opacity:0.9;">دکتر نوشین فرهادی<br>داروساز مسئول فنی · نظام پزشکی ۴۹۱۲۰<br>پروانه رسمی وزارت بهداشت: ۱۴۰۵-۸۸۴۱۲</p>`,
                  color: "#FFFFFF",
                  size: 12,
                }),
              ]
            ),
            innerContainer(
              {
                width: { unit: "%", size: 25 },
                width_mobile: { unit: "%", size: 100 },
                flex_direction: "column",
                flex_gap: gap(8),
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeHeading({ title: "📞 ۰۹۱۲۳۴۵۶۷۸۹", tag: "div", color: "#A7F3D0", size: 13, weight: "800", url: "tel:09123456789" }),
                nativeText({
                  html: `<p style="margin:0 0 6px;opacity:0.84;">اینستاگرام: @arka.demo</p><p style="margin:0;opacity:0.84;">🚚 تحویل پلمب با زنجیره سرد</p>`,
                  color: "#FFFFFF",
                  size: 12,
                }),
              ]
            ),
          ]
        ),
        nativeText({
          html: `<p style="margin:0;">توجه بالینی: اطلاعات و راهنمایی‌های این وب‌سایت جنبه آموزشی دارد و جایگزین تشخیص یا ویزیت حضوری پزشک نیست. در موارد اورژانسی با ۱۱۵ تماس بگیرید.</p>`,
          color: "#FDE68A",
          bg: "rgba(255,255,255,0.06)",
          borderColor: "rgba(252,211,77,0.38)",
          radius: 10,
          pad: [14, 18, 14, 18],
          size: 12,
          weight: "700",
        }),
      ]
    ),
  ];

  return serializeTemplate("داروخانه و کلینیک سلامت آرکا", nodes);
}

export function buildCafeTemplate(): string {
  const bg = "#FAF7F2";
  const ink = "#3E271E";

  const specs = [
    { label: "فاصله ارسال", val: "زیر ۴۸ ساعت پس از رُست" },
    { label: "کیفیت دانه", val: "امتیاز +۸۸ SCA" },
    { label: "آسیاب سفارشی", val: "در لحظه بسته‌بندی" },
  ];

  const nodes: ElementorNode[] = [
    // 1. Centered 3-Col Cafe Header
    sectionWrapper(
      bg,
      customWidget("arka-header", {
        demo_theme: "cafe",
        show_promo: "",
        logo_text: "کافه و رُستری آرکا",
        logo_sub: "ARKA ROASTERY",
        show_cart: "yes",
        cta_text: "کیسه خرید",
        header_bg: bg,
        header_text: ink,
        accent_color: "#243A2E",
        menu_items: [
          { _id: "cf1", label: "دانه‌های تازه", url: { url: "#cafe-beans" } },
          { _id: "cf2", label: "لابراتوار دم‌آوری", url: { url: "#cafe-lab" } },
          { _id: "cf3", label: "منوی کافه", url: { url: "#cafe-menu" } },
          { _id: "cf4", label: "نشانی و تماس", url: { url: "#footer" } },
        ],
      }),
      0
    ),

    // 2. NATIVE Cafe Broadsheet Unboxed Split Hero Container
    container(
      {
        _element_id: "cafe-hero",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        border_border: "solid",
        border_width: box(0, 0, 1, 0),
        border_color: "rgba(62,39,30,0.25)",
        padding: box(0, 0, 0, 0, "px", true),
        flex_direction: "row",
        flex_wrap: "wrap",
        flex_align_items: "stretch",
      },
      [
        // Copy Column (RIGHT)
        innerContainer(
          {
            width: { unit: "%", size: 50 },
            width_tablet: { unit: "%", size: 100 },
            width_mobile: { unit: "%", size: 100 },
            padding: box(48, 36, 48, 36),
            flex_direction: "column",
            flex_justify_content: "space-between",
            flex_gap: gap(28),
            css_classes: "arka-cafe-border-left",
          },
          [
            innerContainer(
              { flex_direction: "column", flex_gap: gap(16), padding: box(0, 0, 0, 0, "px", true) },
              [
                nativeHeading({
                  title: "رُستری تخصصی تک‌خاستگاه · برشته‌کاری روزانه",
                  tag: "span",
                  color: "#243A2E",
                  size: 12,
                  weight: "800",
                }),
                nativeHeading({
                  title: "عطر برشته‌کاری تازه، جرعه به جرعه",
                  tag: "h1",
                  color: ink,
                  fontFamily: "Amiri",
                  size: 56,
                  sizeMobile: 36,
                  weight: "700",
                  lineHeight: 1.12,
                }),
                nativeText({
                  html: `<p style="margin:0;opacity:0.84;line-height:1.9;">دانه‌های سبز انتخابی فصل را هر روز صبح در بچ‌های کوچک برشته می‌کنیم و با آسیاب دقیق متناسب با ابزار دم‌آوری شما ارسال می‌کنیم.</p>`,
                  color: ink,
                  size: 15,
                }),
                innerContainer(
                  {
                    flex_direction: "row",
                    flex_wrap: "wrap",
                    flex_gap: gap(12),
                    padding: box(6, 0, 0, 0),
                  },
                  [
                    nativeButton({
                      text: "انتخاب و خرید دانه قهوه",
                      url: "#cafe-beans",
                      bg: "#243A2E",
                      color: "#FAF7F2",
                      radius: 0,
                      pad: [13, 24, 13, 24],
                      size: 13,
                      cssClass: "arka-inline-w",
                    }),
                    nativeButton({
                      text: "فرمول‌ساز دم‌آوری V60",
                      url: "#cafe-lab",
                      bg: "#FAF7F2",
                      color: ink,
                      borderColor: ink,
                      borderWidth: 1,
                      radius: 0,
                      pad: [13, 24, 13, 24],
                      size: 13,
                      cssClass: "arka-inline-w",
                    }),
                  ]
                ),
              ]
            ),
            // 3-Col Editable Specs Row
            innerContainer(
              {
                border_border: "solid",
                border_width: box(1, 0, 0, 0),
                border_color: "rgba(62,39,30,0.18)",
                padding: box(18, 0, 0, 0),
                flex_direction: "row",
                flex_wrap: "wrap",
                flex_justify_content: "space-between",
                flex_gap: gap(14),
              },
              specs.map((sp) =>
                innerContainer(
                  {
                    width: { unit: "%", size: 31 },
                    width_mobile: { unit: "%", size: 100 },
                    flex_direction: "column",
                    flex_gap: gap(4),
                    padding: box(0, 0, 0, 0, "px", true),
                  },
                  [
                    nativeHeading({ title: sp.label, tag: "span", color: "#243A2E", size: 11, weight: "700" }),
                    nativeHeading({ title: sp.val, tag: "div", color: ink, size: 13, weight: "800" }),
                  ]
                )
              )
            ),
          ]
        ),

        // Full-Bleed Roastery Visual Column (LEFT)
        innerContainer(
          {
            width: { unit: "%", size: 50 },
            width_tablet: { unit: "%", size: 100 },
            width_mobile: { unit: "%", size: 100 },
            background_background: "classic",
            background_color: "#EDE6D9",
            padding: box(0, 0, 0, 0, "px", true),
          },
          [
            nativeImage({
              filename: "cafe_roastery_hero_1796301879978.jpg",
              heightPx: 490,
              radius: 0,
            }),
          ]
        ),
      ]
    ),

    // 3. Roastery Stories
    sectionWrapper(
      bg,
      customWidget("arka-stories", {
        section_title: "یادداشت‌های امروز رُستری",
        section_subtitle: "منحنی برشته‌کاری و بسته‌بندی سوپاپ‌دار",
        section_bg: bg,
        text_color: ink,
        ring_color: "#243A2E",
        stories: [
          { _id: "cfs1", title: "پروفیل رُست امروز", cover: { url: "cafe_roastery_hero_1796301879978.jpg" }, slide_sub: "اتیوپی گوجی شسته · رُست لایت-مدیوم", caption: "ترک اول در دقیقه ۹:۱۲ با توسعه ۱۶ درصدی برای حفظ عطر یاس، هلو و لیموی شیرین (امتیاز کاپینگ ۸۸٫۷۵).", cta_text: "سفارش این دانه", cta_url: { url: "#cafe-beans" } },
          { _id: "cfs2", title: "بسته‌بندی روز", cover: { url: "cafe_coffee_bags_1796303328098.jpg" }, slide_sub: "آسیاب سفارشی در لحظه بسته‌بندی", caption: "بلافاصله پس از گاززدایی کنترل‌شده، دانه‌ها بر اساس روش دم‌آوری شما آسیاب و ارسال می‌شوند.", cta_text: "مشاهده دانه‌ها", cta_url: { url: "#cafe-beans" } },
        ],
      }),
      0
    ),

    // 4. Fresh Roasted Coffee Beans Catalog
    sectionWrapper(
      bg,
      customWidget("arka-woo-products", {
        section_id: "cafe-beans",
        section_kicker: "تک‌خاستگاه‌های منتخب فصل",
        section_title: "دانه‌های تازه برشته‌شده",
        data_source: "hybrid",
        woo_limit: 4,
        card_variant: "cafe-beans",
        columns: 2,
        show_filters: "yes",
        filter_tabs_csv: "همه,لایت,مدیوم,اسپرسو کلاسیک",
        section_bg: bg,
        text_color: ink,
        accent_color: "#243A2E",
        btn_bg: "#243A2E",
        btn_color: bg,
        price_color: "#243A2E",
        items: [
          { _id: "cb1", title: "اتیوپی گوجی · هامبلا", brand_or_cat: "لایت", subtitle: "هلو تازه · گل یاس · شکوفه پرتقال — طبیعی (Natural)", irc_or_badge: "SCA ۸۸٫۷ · ۲۱۰۰ متر", acidity_dots: 4, sweetness_dots: 5, body_dots: 3, price: 540000, image: { url: "cafe_coffee_bags_1796303328098.jpg" }, btn_text: "افزودن به کیسه" },
          { _id: "cb2", title: "کلمبیا هویلا · پینک بوربن", brand_or_cat: "مدیوم", subtitle: "کارامل نمکی · توت‌فرنگی · کاکائو شیرین — شسته (Washed)", irc_or_badge: "SCA ۸۸٫۲ · ۱۸۵۰ متر", acidity_dots: 4, sweetness_dots: 5, body_dots: 4, price: 590000, image: { url: "cafe_coffee_bags_1796303328098.jpg" }, btn_text: "افزودن به کیسه" },
          { _id: "cb3", title: "گواتمالا آنتیگوا · رزرو", brand_or_cat: "اسپرسو کلاسیک", subtitle: "شکلات تلخ ۷۰٪ · فندق برشته · آلبالو — هانی (Honey)", irc_or_badge: "SCA ۸۷٫۴ · ۱۶۵۰ متر", acidity_dots: 3, sweetness_dots: 4, body_dots: 5, price: 495000, image: { url: "cafe_coffee_bags_1796303328098.jpg" }, btn_text: "افزودن به کیسه" },
          { _id: "cb4", title: "کنیا نیری · SL28", brand_or_cat: "لایت", subtitle: "انگور فرنگی سیاه · گریپ‌فروت · نیشکر — شسته دوبل", irc_or_badge: "SCA ۸۹٫۲ · ۱۹۵۰ متر", acidity_dots: 5, sweetness_dots: 4, body_dots: 4, price: 620000, image: { url: "cafe_coffee_bags_1796303328098.jpg" }, btn_text: "افزودن به کیسه" },
        ],
      }),
      0
    ),

    // 5. Interactive V60 Brew Lab
    sectionWrapper(
      bg,
      customWidget("arka-interactive-tools", {
        section_id: "cafe-lab",
        tool_type: "cafe_brew_lab",
        kicker: "آزمایشگاه فرمول دم‌آوری کافه آرکا",
        title: "دستور دم‌آوری متناسب با ابزار شما",
        subtitle: "ابزار دم‌آوری، تعداد فنجان و شدت دلخواه را انتخاب کنید و تایمر باریستا را روشن کنید.",
        section_bg: bg,
        box_bg: "#FFFFFF",
        box_text: ink,
        accent_color: "#243A2E",
      }),
      0
    ),

    // 6. Dotted 2-Col Bar & Bakery Menu
    sectionWrapper(
      bg,
      customWidget("arka-editorial-list", {
        section_id: "cafe-menu",
        section_kicker: "حضوری در عمارت کریم‌خان",
        section_title: "منوی امروز بار و بیکری",
        list_style: "cafe-dotted-menu",
        section_bg: bg,
        bg_color: "#FFFFFF",
        text_color: ink,
        accent_color: "#243A2E",
        items: [
          { _id: "cm1", group_title: "بارِ دم‌آوری تخصصی و اسپرسو", title: "فیلتر V60 اتیوپی تک‌خاستگاه", subtitle: "دم‌آوری سرمیز با آب معدنی تنظیم‌شده", metric: "۱۶۵٬۰۰۰ تومان" },
          { _id: "cm2", group_title: "بارِ دم‌آوری تخصصی و اسپرسو", title: "کورتادو مخملی آرکا", subtitle: "دبل ریسترتو گواتمالا با شیر تازه کم‌لاکتوز", metric: "۱۳۵٬۰۰۰ تومان" },
          { _id: "cm3", group_title: "بارِ دم‌آوری تخصصی و اسپرسو", title: "فلت وایت کاراملی", subtitle: "فوم ریز ابریشمی با شیرینی طبیعی دانه", metric: "۱۴۵٬۰۰۰ تومان" },
          { _id: "cm4", group_title: "بارِ دم‌آوری تخصصی و اسپرسو", title: "آیس کلد برو ۱۶ ساعته", subtitle: "عصاره‌گیری سرد کنیا با یخ شفاف دست‌ساز", metric: "۱۵۵٬۰۰۰ تومان" },
          { _id: "cm5", group_title: "نوشیدنی‌های امضای فصلی و بیکری", title: "اسپرسو تونیک رزماری و نارنج", subtitle: "ترکیب باطراوت اسپرسو روشن و عرقیات گلی", metric: "۱۷۵٬۰۰۰ تومان" },
          { _id: "cm6", group_title: "نوشیدنی‌های امضای فصلی و بیکری", title: "ماچا لاته آیینی اوجی", subtitle: "ماچای درجه یک ژاپنی با شیر جو دوسر", metric: "۱۸۵٬۰۰۰ تومان" },
          { _id: "cm7", group_title: "نوشیدنی‌های امضای فصلی و بیکری", title: "کروسان کره‌ای بادام برشته", subtitle: "پخت ساعت ۷ صبح با لایه‌های ۲۷گانه ترد", metric: "۱۴۰٬۰۰۰ تومان" },
          { _id: "cm8", group_title: "نوشیدنی‌های امضای فصلی و بیکری", title: "تارت شکلات تلخ و نمک دریا", subtitle: "گاناش ۷۲٪ اکوادور و خمیر سابله وانیلی", metric: "۱۶۰٬۰۰۰ تومان" },
        ],
      }),
      0
    ),

    // 7. NATIVE Cafe Forest-Green Footer
    container(
      {
        _element_id: "footer",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: "#243A2E",
        border_border: "solid",
        border_width: box(4, 0, 0, 0),
        border_color: ink,
        padding: box(52, 20, 52, 20),
        flex_direction: "row",
        flex_wrap: "wrap",
        flex_justify_content: "space-between",
        flex_align_items: "flex-end",
        flex_gap: gap(24),
      },
      [
        innerContainer(
          {
            width: { unit: "%", size: 58 },
            width_mobile: { unit: "%", size: 100 },
            flex_direction: "column",
            flex_gap: gap(10),
            padding: box(0, 0, 0, 0, "px", true),
          },
          [
            nativeHeading({
              title: "کافه و رُستری آرکا",
              tag: "h2",
              color: "#FAF7F2",
              fontFamily: "Amiri",
              size: 38,
              sizeMobile: 28,
              weight: "700",
            }),
            nativeText({
              html: `<p style="margin:0;opacity:0.86;">📍 تهران، خیابان کریم‌خان، کوچه بهار، عمارت آجرنمای آرکا، پلاک ۲۸</p>`,
              color: "#FAF7F2",
              size: 12,
            }),
          ]
        ),
        innerContainer(
          {
            width: { unit: "%", size: 36 },
            width_mobile: { unit: "%", size: 100 },
            flex_direction: "column",
            flex_gap: gap(4),
            padding: box(0, 0, 0, 0, "px", true),
          },
          [
            nativeHeading({
              title: "همه‌روزه · ۰۸:۰۰ تا ۲۳:۰۰",
              tag: "div",
              align: "left",
              color: "#FAF7F2",
              size: 12,
              weight: "800",
            }),
            nativeText({
              html: `<p style="margin:0;opacity:0.82;">۰۹۱۲۳۴۵۶۷۸۹ · @arka.roastery</p>`,
              align: "left",
              color: "#FAF7F2",
              size: 12,
            }),
          ]
        ),
      ]
    ),
  ];

  return serializeTemplate("کافه و رُستری تخصصی آرکا", nodes);
}
