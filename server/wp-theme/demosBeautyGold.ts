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

export function buildBeautyTemplate(): string {
  const bg = "#F4EBDD";

  const processSteps = [
    {
      num: "۰۱",
      title: "گفت‌وگو و خوانش چهره",
      desc: "نور پوست، فرم استخوان‌بندی، جنس مو و حال‌وهوای لباس شما را با دقت بررسی می‌کنیم تا پیشنهاد دقیق بدهیم.",
      bg: "#E8546B",
      fg: "#FFFFFF",
      cls: "arka-tilted-neg",
    },
    {
      num: "۰۲",
      title: "آماده‌سازی عمیق زیرساز",
      desc: "هیچ رنگ و پودری روی پوست خسته نمی‌نشیند. نخست رطوبت و آرامش بافت را با سرم‌های گیاهی بیدار می‌کنیم.",
      bg: "#F6A87C",
      fg: "#1A0F14",
      cls: "arka-tilted-pos",
    },
    {
      num: "۰۳",
      title: "اجرای لایه‌لایه و امضادار",
      desc: "با براش‌های دست‌ساز و تکنیک‌های مدرن، هر خط و سایه طوری می‌نشیند که خودتان بمانید؛ فقط درخشان‌تر.",
      bg: "#8A9A6B",
      fg: "#FFFFFF",
      cls: "arka-tilted-neg",
    },
    {
      num: "۰۴",
      title: "تست نور و تثبیت نهایی",
      desc: "در نور طبیعی پنجره و فلاش دوربین نتیجه را چک می‌کنیم تا تا آخرین ساعت مراسم بی‌نقص بماند.",
      bg: "#1A0F14",
      fg: "#F4EBDD",
      cls: "arka-tilted-pos",
    },
  ];

  const teamMembers = [
    {
      mono: "م.ک",
      name: "مهتا کریمی",
      role: "کارگردان میکاپ و بنیان‌گذار",
      exp: "۱۱ سال تجربه ادیتوریال",
      quote: "آرایش خوب چهره را پنهان نمی‌کند؛ بهترین نورش را روشن می‌کند.",
      monoBg: "#E8546B",
    },
    {
      mono: "آ.س",
      name: "آیدا سپهری",
      role: "طراح ارشد استایل مو و رنگ",
      exp: "۹ سال تجربه بالیاژ",
      quote: "مو باید حتی پس از شینیون هم حرکت طبیعی و لطافتش را حفظ کند.",
      monoBg: "#F6A87C",
    },
    {
      mono: "س.ن",
      name: "سارا نصیری",
      role: "متخصص تراپی پوست",
      exp: "۸ سال تجربه اسپا",
      quote: "پوست سالم زیباترین بوم جهان است.",
      monoBg: "#8A9A6B",
    },
  ];

  const testimonials = [
    {
      name: "نگین شریفی",
      srv: "میکاپ عروس",
      quote: "تا ساعت دو نیمه‌شب حتی یک خط کنار لبخندم نیفتاد و همه می‌پرسیدند پوستت چرا این‌قدر طبیعی می‌درخشه.",
      cls: "arka-tilt-card-1",
    },
    {
      name: "پریسا فرهادی",
      srv: "بالیاژ و کراتین",
      quote: "اولین سالنی بود که موهام بعد از دکلره از قبل هم نرم‌تر شد. رنگش دقیقاً همون عسلی گرم بود.",
      cls: "arka-tilt-card-2",
    },
    {
      name: "ترانه کاظمی",
      srv: "فیشیال تخصصی",
      quote: "فضای آرکا اصلاً شلوغ و پراسترس نیست؛ انگار وارد یک گالری آرام شدی.",
      cls: "arka-tilt-card-3",
    },
  ];

  const beautyGalleryCards: Array<{
    w: number;
    h: number;
    img?: string;
    title: string;
    sub: string;
    bg: string;
    manifesto?: boolean;
  }> = [
    {
      w: 61,
      h: 340,
      img: "beauty_hero_editorial_1796300285100.jpg",
      title: "پرتره ادیتوریال نور طلایی",
      sub: "میکاپ مرجانی + پوست شیشه‌ای",
      bg: "#1A0F14",
    },
    {
      w: 37,
      h: 340,
      img: "beauty_lookbook_atelier_1796300287473.jpg",
      title: "اتاق اسپا و آبرسانی",
      sub: "معماری تراورتن گرم فرشته",
      bg: "#8A9A6B",
    },
    {
      w: 32,
      h: 250,
      img: "cosmetics_makeup_kit_1796303326826.jpg",
      title: "پالت رنگ‌سازی مخملی",
      sub: "تست اختصاصی پیگمنت‌ها",
      bg: "#E8546B",
    },
    {
      w: 32,
      h: 250,
      img: "cosmetics_skincare_dropper_1796303325499.jpg",
      title: "سرم‌های آماده پیش از کار",
      sub: "آماده‌سازی ۴۵ دقیقه‌ای زیرساز",
      bg: "#F6A87C",
    },
    {
      w: 32,
      h: 250,
      title: "۲۰ سال تخصص در زیبایی طبیعی بدون فیلتر",
      sub: "تایپوگرافی مانیفست آتلیه",
      bg: "#1A0F14",
      manifesto: true,
    },
  ];

  const nodes: ElementorNode[] = [
    // 1. Floating Pill Header
    sectionWrapper(
      bg,
      customWidget("arka-header", {
        demo_theme: "beauty",
        show_promo: "",
        logo_text: "آرکا بیوتی",
        logo_sub: "Pop Atelier · Tehran",
        show_search: "",
        show_account: "",
        show_cart: "yes",
        cta_text: "رزرو نوبت آنلاین",
        cta_url: { url: "#beauty-booking" },
        subnav_note: "تهران، خیابان فرشته، کوچه رز، پلاک ۱۸ · @arka.demo",
        header_bg: "rgba(255,255,255,0.88)",
        header_text: "#1A0F14",
        accent_color: "#E8546B",
        cta_bg: "#1A0F14",
        cta_color: "#F4EBDD",
        menu_items: [
          { _id: "bm1", label: "خدمات آتلیه", url: { url: "#beauty-services" } },
          { _id: "bm2", label: "قبل و بعد", url: { url: "#beauty-lookbook" } },
          { _id: "bm3", label: "تیم ما", url: { url: "#beauty-team" } },
          { _id: "bm4", label: "تعرفه و عروس", url: { url: "#beauty-pricing" } },
          { _id: "bm5", label: "گالری", url: { url: "#beauty-gallery" } },
        ],
      }),
      0
    ),

    // 2. NATIVE Beauty Pop Atelier Hero Container
    container(
      {
        _element_id: "beauty-hero",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(32, 20, 42, 20),
        flex_direction: "row",
        flex_wrap: "wrap",
        flex_align_items: "center",
        flex_justify_content: "space-between",
        flex_gap: gap(32),
        css_classes: "arka-demo-beauty",
      },
      [
        // Copy Column (RIGHT in RTL)
        innerContainer(
          {
            width: { unit: "%", size: 55 },
            width_tablet: { unit: "%", size: 100 },
            width_mobile: { unit: "%", size: 100 },
            flex_direction: "column",
            flex_align_items: "flex-start",
            flex_gap: gap(18),
            padding: box(0, 0, 0, 0, "px", true),
          },
          [
            innerContainer(
              {
                flex_direction: "row",
                flex_wrap: "wrap",
                flex_align_items: "center",
                flex_gap: gap(12),
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeHeading({
                  title: "★ ۴٫۹ از ۵ (۳۸۰ نظر ثبت‌شده)",
                  tag: "span",
                  color: "#1A0F14",
                  size: 12,
                  weight: "700",
                  cssClass: "arka-inline-w",
                }),
                nativeHeading({
                  title: "Pop Atelier · Tehran",
                  tag: "span",
                  color: "#1A0F14",
                  fontFamily: "Cormorant Garamond",
                  fontStyle: "italic",
                  size: 14,
                  weight: "700",
                  cssClass: "arka-inline-w",
                }),
              ]
            ),
            nativeHeading({
              title: "آتلیه مدرن زیبایی · فرشته تهران",
              tag: "span",
              color: "#1A0F14",
              bg: "#F6A87C",
              borderColor: "#1A0F14",
              borderWidth: 1,
              radius: 999,
              pad: [6, 14, 6, 14],
              size: 12,
              weight: "800",
              cssClass: "arka-kicker-tilt",
            }),
            nativeHeading({
              title: "زیبایی، با امضای شما",
              tag: "h1",
              color: "#1A0F14",
              fontFamily: "Lalezar",
              size: 86,
              sizeMobile: 48,
              weight: "400",
              lineHeight: 0.94,
            }),
            nativeText({
              html: `<p style="margin:0;opacity:0.86;">آتلیه تخصصی میکاپ ادیتوریال، استایلینگ مو و مراقبت پوست با الهام از مد معاصر و زیبایی طبیعی هر چهره.</p>`,
              color: "#1A0F14",
              size: 16,
              lineHeight: 1.85,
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
                  text: "رزرو نوبت آنلاین",
                  url: "#beauty-booking",
                  bg: "#1A0F14",
                  color: "#F4EBDD",
                  radius: 99,
                  pad: [14, 28, 14, 28],
                  size: 13,
                  cssClass: "arka-inline-w",
                }),
                nativeButton({
                  text: "تست ۶۰ ثانیه‌ای استایل‌یاب",
                  url: "#beauty-quiz-banner",
                  bg: "transparent",
                  color: "#1A0F14",
                  borderColor: "#1A0F14",
                  borderWidth: 1,
                  radius: 99,
                  pad: [14, 26, 14, 26],
                  size: 13,
                  cssClass: "arka-inline-w",
                }),
              ]
            ),
          ]
        ),

        // Arch Visual Column (LEFT in RTL)
        innerContainer(
          {
            width: { unit: "%", size: 40 },
            width_tablet: { unit: "%", size: 100 },
            width_mobile: { unit: "%", size: 100 },
            padding: box(0, 0, 0, 0, "px", true),
            css_classes: "arka-beauty-arch-col",
          },
          [
            nativeImage({
              filename: "beauty_hero_editorial_1796300285100.jpg",
              cssClass: "arka-beauty-arch",
            }),
            nativeHeading({
              title: "پوست شیشه‌ای · بدون فیلتر",
              tag: "span",
              color: "#FFFFFF",
              bg: "#8A9A6B",
              borderColor: "#1A0F14",
              borderWidth: 1,
              radius: 16,
              pad: [8, 16, 8, 16],
              size: 12,
              weight: "700",
              cssClass: "arka-beauty-sticker-widget",
            }),
            customWidget(
              "arka-showcase-sections",
              {
                section_id: "beauty-booking",
                section_mode: "beauty-spin-badge",
                kicker: "رزرو نوبت • خانه زیبایی آرکا •",
                title: "📅",
                text_color: "#FFFFFF",
                accent_main: "#E8546B",
              },
              "arka-spin-corner"
            ),
          ]
        ),
      ]
    ),

    // 3. Tilted Animated Service Marquee
    sectionWrapper(
      bg,
      customWidget("arka-showcase-sections", {
        section_id: "beauty-marquee",
        section_mode: "beauty-marquee",
        subtitle: "میکاپ ادیتوریال و عروس | شینیون مجسمه‌وار و بافت | تراپی پوست شیشه‌ای | رنگ و لایت اختصاصی بدون آسیب | طراحی ابرو با هندسه چهره",
        section_bg: "#1A0F14",
        text_color: "#F4EBDD",
        accent_main: "#E8546B",
      }),
      0
    ),

    // 4. Stories Rail
    sectionWrapper(
      bg,
      customWidget("arka-stories", {
        section_title: "استوری‌ها و پشت‌صحنه آتلیه",
        section_subtitle: "گزارش روز از سالن فرشته",
        section_bg: bg,
        text_color: "#1A0F14",
        ring_color: "#E8546B",
        show_eslimi_divider: "",
        stories: [
          { _id: "bs1", title: "تغییر قبل و بعد", cover: { url: "beauty_hero_editorial_1796300285100.jpg" }, slide_sub: "پشت‌صحنه آتلیه فرشته", caption: "آماده‌سازی ۴۵ دقیقه‌ای پوست با سرم‌های هیالورونیک و ماساژ گواشا پیش از میکاپ، راز ماندگاری ۱۲ ساعته در نور روز است.", cta_text: "رزرو این پکیج", cta_url: { url: "#beauty-booking" } },
          { _id: "bs2", title: "فیشیال تخصصی", cover: { url: "beauty_lookbook_atelier_1796300287473.jpg" }, slide_sub: "اتاق مراقبت گیاهی آرکا", caption: "تمامی سرم‌ها و عصاره‌های گیاهی متناسب با آنالیز دیجیتال رطوبت و سد دفاعی پوست شما انتخاب می‌شوند.", cta_text: "مشاهده خدمات پوستی", cta_url: { url: "#beauty-services" } },
          { _id: "bs3", title: "پکیج عروس", cover: { url: "cosmetics_makeup_kit_1796303326826.jpg" }, slide_sub: "همراهی کامل از تست تا روز مراسم", caption: "شامل جلسه تست رنگ و فرم صورت، فیشیال سه‌مرحله‌ای، میکاپ ضدآب، استایل مو و همراهی تیم تا لحظه عکاسی.", cta_text: "مشاهده بلیت عروس", cta_url: { url: "#beauty-pricing" } },
          { _id: "bs4", title: "پیشنهاد فصل", cover: { url: "cosmetics_skincare_dropper_1796303325499.jpg" }, slide_sub: "فقط سه‌شنبه‌ها و چهارشنبه‌ها", caption: "رزرو هم‌زمان فیشیال و استایل مو برای دو نفر با ۲۰ درصد امتیاز ویژه آتلیه.", cta_text: "رزرو سریع نوبت", cta_url: { url: "#beauty-booking" } },
        ],
      }),
      0
    ),

    // 5. Dark Services Accordion Index
    sectionWrapper(
      "#1A0F14",
      customWidget("arka-showcase-sections", {
        section_id: "beauty-services",
        section_mode: "beauty-services-index",
        kicker: "منوی خدمات تخصصی آتلیه",
        title: "فهرست آفرینش زیبایی",
        subtitle: "روی هر عنوان بزنید تا فهرست کامل زیرخدمات، مدت اجرا و تعرفه پایه باز شود.",
        section_bg: "#1A0F14",
        text_color: "#F4EBDD",
        accent_main: "#F6A87C",
        items: [
          {
            _id: "sv1",
            num_or_tag: "۰۱",
            title: "میکاپ و کانتور ادیتوریال",
            latin_or_role: "Editorial Makeup",
            price_or_metric: "از ۳٬۸۰۰٬۰۰۰ تومان",
            description: "پوست طبیعی و نفس‌کش، بدون ماسیدگی و با ماندگاری بالا در عکاسی.",
            extra_lines: "میکاپ نچرال و دی‌لایت|۷۵ دقیقه|۳٬۸۰۰٬۰۰۰ تومان\nمیکاپ گلم شب و مهمانی|۹۰ دقیقه|۴٬۹۰۰٬۰۰۰ تومان\nتست اختصاصی میکاپ عروس|۹۰ دقیقه|۳٬۲۰۰٬۰۰۰ تومان",
          },
          {
            _id: "sv2",
            num_or_tag: "۰۲",
            title: "رنگ، لایت و استایلینگ مو",
            latin_or_role: "Sculptural Hair",
            price_or_metric: "از ۴٬۵۰۰٬۰۰۰ تومان",
            description: "بالیاژهای گرم، کراتین احیایی ابریشم و شینیون‌های مدرن کم‌سنجاق.",
            extra_lines: "شینیون مدرن و براشینگ مجسمه‌ای|۶۰ دقیقه|۲٬۴۰۰٬۰۰۰ تومان\nآمبره و بالیاژ آفتابی با اولاپلکس|۱۸۰ دقیقه|۷٬۸۰۰٬۰۰۰ تومان\nبوتاکس و پروتئین‌تراپی احیایی|۱۲۰ دقیقه|۴٬۵۰۰٬۰۰۰ تومان",
          },
          {
            _id: "sv3",
            num_or_tag: "۰۳",
            title: "اسپا و تراپی پوست شیشه‌ای",
            latin_or_role: "Glass Skin Atelier",
            price_or_metric: "از ۲٬۹۰۰٬۰۰۰ تومان",
            description: "پاکسازی عمیق بدون التهاب، اکسیژن‌رسانی و آبرسانی چندلایه.",
            extra_lines: "فیشیال کلاسیک آرکا + ماسک جلبک|۶۰ دقیقه|۲٬۹۰۰٬۰۰۰ تومان\nتراپی روشن‌کننده و ضدلک ویتامین C|۷۵ دقیقه|۳٬۹۰۰٬۰۰۰ تومان\nلیفتینگ غیرتهاجمی و ماساژ بوکال|۸۰ دقیقه|۴٬۶۰۰٬۰۰۰ تومان",
          },
          {
            _id: "sv4",
            num_or_tag: "۰۴",
            title: "طراحی هندسی ابرو و مژه",
            latin_or_role: "Brow & Lash Craft",
            price_or_metric: "از ۱٬۴۵۰٬۰۰۰ تومان",
            description: "لیفت و لمینیت با مواد ارگانیک و فرم‌دهی بر اساس استخوان‌بندی صورت.",
            extra_lines: "اصلاح هندسی و تینت ابرو|۳۵ دقیقه|۱٬۱۰۰٬۰۰۰ تومان\nلیفت و لمینیت ابرو با کراتین|۴۵ دقیقه|۱٬۴۵۰٬۰۰۰ تومان\nاکستنشن مژه اسپایکی و طبیعی|۹۰ دقیقه|۲٬۳۰۰٬۰۰۰ تومان",
          },
        ],
      }),
      0
    ),

    // 6. Interactive Before/After Lookbook
    sectionWrapper(
      bg,
      customWidget("arka-showcase-sections", {
        section_id: "beauty-lookbook",
        section_mode: "beauty-lookbook",
        kicker: "لوک‌بوک تحول زنده",
        title: "مقایسه تعاملی قبل و بعد",
        subtitle: "اسلایدر روی کارت را به چپ و راست بکشید ↔",
        section_bg: bg,
        text_color: "#1A0F14",
        accent_main: "#E8546B",
        items: [
          { _id: "lb1", title: "نگاه زردآلویی تابستانی", latin_or_role: "مهتا کریمی", price_or_metric: "پوست آماده و بدون آرایش", description: "روتین آبرسانی سه‌گانه و پرایمر روشن‌کننده", extra_lines: "پوشش شبنم‌دار + رژ مرجانی", bg_color: "#E8546B", accent_color: "#F6A87C", fg_color: "#FFFFFF" },
          { _id: "lb2", title: "شینیون گره فرانسوی مدرن", latin_or_role: "آیدا سپهری", price_or_metric: "بافت آماده با موس حجم‌دهنده", description: "آماده‌سازی ساقه مو با اسپری محافظ حرارت", extra_lines: "فرم‌دهی مجسمه‌ای بدون تافت سنگین", bg_color: "#8A9A6B", accent_color: "#1A0F14", fg_color: "#FFFFFF" },
          { _id: "lb3", title: "گلو پوست پیش از مراسم", latin_or_role: "سارا نصیری", price_or_metric: "پوست دهیدراته و خسته", description: "لایه‌برداری آنزیمی ملایم و درماپلنینگ", extra_lines: "درخشش شیشه‌ای و یکدست", bg_color: "#E8546B", accent_color: "#8A9A6B", fg_color: "#FFFFFF" },
        ],
      }),
      0
    ),

    // 7. NATIVE 4 Tilted Process Cards Container
    container(
      {
        _element_id: "beauty-process",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 960 },
        background_background: "classic",
        background_color: bg,
        padding: box(42, 20, 42, 20),
        flex_direction: "column",
        flex_gap: gap(22),
      },
      [
        innerContainer(
          {
            flex_direction: "column",
            flex_align_items: "center",
            flex_gap: gap(6),
            padding: box(0, 0, 14, 0),
          },
          [
            nativeHeading({
              title: "آیین کار آتلیه",
              tag: "span",
              align: "center",
              color: "#8A9A6B",
              size: 12,
              weight: "800",
            }),
            nativeHeading({
              title: "چهار گام تا درخشش بی‌نقص",
              tag: "h2",
              align: "center",
              color: "#1A0F14",
              fontFamily: "Lalezar",
              size: 46,
              sizeMobile: 32,
              weight: "400",
            }),
          ]
        ),
        ...processSteps.map((st) =>
          innerContainer(
            {
              background_background: "classic",
              background_color: st.bg,
              border_border: "solid",
              border_width: box(1, 1, 1, 1, "px", true),
              border_color: "rgba(26,15,20,0.16)",
              border_radius: box(30, 30, 30, 30, "px", true),
              padding: box(30, 36, 30, 36),
              flex_direction: "row",
              flex_wrap: "wrap",
              flex_justify_content: "space-between",
              flex_align_items: "center",
              flex_gap: gap(16),
              css_classes: st.cls,
            },
            [
              nativeHeading({
                title: st.num,
                tag: "span",
                color: st.fg,
                fontFamily: "Lalezar",
                size: 48,
                weight: "400",
                cssClass: "arka-inline-w",
              }),
              innerContainer(
                {
                  width: { unit: "%", size: 78 },
                  width_mobile: { unit: "%", size: 100 },
                  flex_direction: "column",
                  flex_gap: gap(8),
                  padding: box(0, 0, 0, 0, "px", true),
                },
                [
                  nativeHeading({
                    title: st.title,
                    tag: "h3",
                    color: st.fg,
                    size: 24,
                    weight: "900",
                  }),
                  nativeText({
                    html: `<p style="margin:0;opacity:0.92;line-height:1.85;">${st.desc}</p>`,
                    color: st.fg,
                    size: 14,
                  }),
                ]
              ),
            ]
          )
        ),
      ]
    ),

    // 8. NATIVE Coral Team Section Container
    container(
      {
        _element_id: "beauty-team",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: "#E8546B",
        padding: box(56, 20, 56, 20),
        flex_direction: "column",
        flex_gap: gap(28),
      },
      [
        innerContainer(
          {
            flex_direction: "row",
            flex_wrap: "wrap",
            flex_justify_content: "space-between",
            flex_align_items: "flex-end",
            flex_gap: gap(14),
            padding: box(0, 0, 0, 0, "px", true),
          },
          [
            nativeHeading({
              title: "دست‌های خلاق آتلیه آرکا",
              tag: "h2",
              color: "#FFFFFF",
              fontFamily: "Lalezar",
              size: 48,
              sizeMobile: 32,
              weight: "400",
            }),
            nativeText({
              html: `<p style="margin:0;opacity:0.9;">متخصصانی با پیشینه مد، مجلات زیبایی و استودیوهای عکاسی تهران و استانبول.</p>`,
              color: "#FFFFFF",
              size: 13,
            }),
          ]
        ),
        innerContainer(
          {
            flex_direction: "row",
            flex_wrap: "wrap",
            flex_justify_content: "space-between",
            flex_gap: gap(18),
            padding: box(0, 0, 0, 0, "px", true),
          },
          teamMembers.map((tm) =>
            innerContainer(
              {
                width: { unit: "%", size: 32 },
                width_tablet: { unit: "%", size: 48.5 },
                width_mobile: { unit: "%", size: 100 },
                background_background: "classic",
                background_color: "#1A0F14",
                border_radius: box(26, 26, 26, 26, "px", true),
                padding: box(26, 26, 26, 26, "px", true),
                flex_direction: "column",
                flex_gap: gap(12),
              },
              [
                nativeHeading({
                  title: tm.mono,
                  tag: "span",
                  align: "center",
                  color: "#FFFFFF",
                  bg: tm.monoBg,
                  fontFamily: "Lalezar",
                  size: 20,
                  weight: "400",
                  cssClass: "arka-beauty-circle-monogram",
                }),
                nativeHeading({
                  title: tm.name,
                  tag: "h3",
                  color: "#F4EBDD",
                  size: 20,
                  weight: "900",
                }),
                nativeHeading({
                  title: tm.role,
                  tag: "span",
                  color: "#F6A87C",
                  fontFamily: "Cormorant Garamond",
                  fontStyle: "italic",
                  size: 16,
                  weight: "600",
                }),
                nativeText({
                  html: `<p style="margin:0 0 6px;opacity:0.7;">${tm.exp}</p><p style="margin:0;opacity:0.9;line-height:1.75;">«${tm.quote}»</p>`,
                  color: "#F4EBDD",
                  size: 13,
                }),
              ]
            )
          )
        ),
      ]
    ),

    // 9. Pricing Tabs & VIP Bridal Ticket
    sectionWrapper(
      bg,
      customWidget("arka-showcase-sections", {
        section_id: "beauty-pricing",
        section_mode: "beauty-pricing-bridal",
        title: "منوی تعرفه‌ها و پکیج عروس",
        section_bg: bg,
        text_color: "#1A0F14",
        accent_main: "#E8546B",
        ticket_kicker: "بلیت اختصاصی عروس",
        ticket_latin: "Royal Editorial Bridal Experience",
        ticket_title: "پکیج جامع عروس آرکا ۱۴۰۵",
        ticket_price: 24500000,
        ticket_includes: "مشاوره اختصاصی و تست کامل میکاپ پیش از مراسم\nدوره آماده‌سازی دو هفته‌ای پوست و آبرسانی شیشه‌ای\nطراحی و اجرای مو + نصب حرفه‌ای تاج و تور\nاکستنشن مژه تار به تار و مانیکور ناخن\nهمراهی کارشناس میکاپ تا پایان عکاسی فضای باز",
        ticket_btn: "رزرو مشاوره پکیج عروس",
        items: [
          { _id: "tp1", title: "میکاپ و کانتور", extra_lines: "میکاپ نچرال و دی‌لایت|۷۵ دقیقه|۳٬۸۰۰٬۰۰۰ تومان\nمیکاپ گلم شب و مهمانی|۹۰ دقیقه|۴٬۹۰۰٬۰۰۰ تومان\nتست اختصاصی میکاپ عروس|۹۰ دقیقه|۳٬۲۰۰٬۰۰۰ تومان" },
          { _id: "tp2", title: "مو و بالیاژ", extra_lines: "شینیون مدرن و براشینگ مجسمه‌ای|۶۰ دقیقه|۲٬۴۰۰٬۰۰۰ تومان\nآمبره و بالیاژ آفتابی با اولاپلکس|۱۸۰ دقیقه|۷٬۸۰۰٬۰۰۰ تومان\nبوتاکس و پروتئین‌تراپی احیایی|۱۲۰ دقیقه|۴٬۵۰۰٬۰۰۰ تومان" },
          { _id: "tp3", title: "تراپی پوست", extra_lines: "فیشیال کلاسیک آرکا + ماسک جلبک|۶۰ دقیقه|۲٬۹۰۰٬۰۰۰ تومان\nتراپی روشن‌کننده و ضدلک ویتامین C|۷۵ دقیقه|۳٬۹۰۰٬۰۰۰ تومان\nلیفتینگ غیرتهاجمی و ماساژ بوکال|۸۰ دقیقه|۴٬۶۰۰٬۰۰۰ تومان" },
          { _id: "tp4", title: "ابرو و مژه", extra_lines: "اصلاح هندسی و تینت ابرو|۳۵ دقیقه|۱٬۱۰۰٬۰۰۰ تومان\nلیفت و لمینیت ابرو با کراتین|۴۵ دقیقه|۱٬۴۵۰٬۰۰۰ تومان\nاکستنشن مژه اسپایکی و طبیعی|۹۰ دقیقه|۲٬۳۰۰٬۰۰۰ تومان" },
        ],
      }),
      0
    ),

    // 10. NATIVE 5-Frame Asymmetric Gallery Container
    container(
      {
        _element_id: "beauty-gallery",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(42, 20, 42, 20),
        flex_direction: "column",
        flex_gap: gap(24),
      },
      [
        innerContainer(
          {
            flex_direction: "row",
            flex_wrap: "wrap",
            flex_justify_content: "space-between",
            flex_align_items: "flex-end",
            flex_gap: gap(12),
            padding: box(0, 0, 0, 0, "px", true),
          },
          [
            innerContainer(
              { flex_direction: "column", flex_gap: gap(4), padding: box(0, 0, 0, 0, "px", true) },
              [
                nativeHeading({ title: "آرشیو تصویری", tag: "span", color: "#8A9A6B", size: 12, weight: "800" }),
                nativeHeading({
                  title: "قاب‌های آتلیه فرشته",
                  tag: "h2",
                  color: "#1A0F14",
                  fontFamily: "Lalezar",
                  size: 46,
                  sizeMobile: 32,
                  weight: "400",
                }),
              ]
            ),
            nativeText({
              html: `<p style="margin:0;opacity:0.75;">نور طبیعی ساعت طلایی · بدون روتوش افراطی</p>`,
              color: "#1A0F14",
              size: 12,
            }),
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
          beautyGalleryCards.map((gf) =>
            gf.manifesto
              ? innerContainer(
                  {
                    width: { unit: "%", size: gf.w },
                    width_tablet: { unit: "%", size: 48.5 },
                    width_mobile: { unit: "%", size: 100 },
                    min_height: { unit: "px", size: gf.h },
                    background_background: "classic",
                    background_color: gf.bg,
                    border_radius: box(26, 26, 26, 26, "px", true),
                    padding: box(24, 24, 24, 24, "px", true),
                    flex_direction: "column",
                    flex_justify_content: "space-between",
                  },
                  [
                    nativeHeading({
                      title: gf.title,
                      tag: "h3",
                      color: "#F4EBDD",
                      fontFamily: "Lalezar",
                      size: 28,
                      weight: "400",
                      lineHeight: 1.35,
                    }),
                    nativeText({
                      html: `<p style="margin:0;opacity:0.75;">${gf.sub}</p>`,
                      color: "#F4EBDD",
                      size: 12,
                    }),
                  ]
                )
              : innerContainer(
                  {
                    width: { unit: "%", size: gf.w },
                    width_tablet: { unit: "%", size: 48.5 },
                    width_mobile: { unit: "%", size: 100 },
                    background_background: "classic",
                    background_color: gf.bg,
                    border_radius: box(26, 26, 26, 26, "px", true),
                    padding: box(0, 0, 0, 0, "px", true),
                    css_classes: "arka-gallery-overlay",
                  },
                  [
                    nativeImage({
                      filename: gf.img || "beauty_hero_editorial_1796300285100.jpg",
                      heightPx: gf.h,
                      radius: 26,
                    }),
                    innerContainer(
                      {
                        padding: box(20, 20, 20, 20, "px", true),
                        flex_direction: "column",
                        flex_gap: gap(4),
                        css_classes: "arka-gallery-overlay-caption",
                      },
                      [
                        nativeHeading({
                          title: gf.title,
                          tag: "div",
                          color: "#FFFFFF",
                          size: 15,
                          weight: "800",
                        }),
                        nativeText({
                          html: `<p style="margin:0;opacity:0.85;">${gf.sub}</p>`,
                          color: "#FFFFFF",
                          size: 11,
                        }),
                      ]
                    ),
                  ]
                )
          )
        ),
      ]
    ),

    // 11. NATIVE Tilted Peach Testimonials Board
    container(
      {
        _element_id: "beauty-testimonials",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(24, 20, 36, 20),
      },
      [
        innerContainer(
          {
            background_background: "classic",
            background_color: "#F6A87C",
            border_border: "solid",
            border_width: box(1, 1, 1, 1, "px", true),
            border_color: "rgba(26,15,20,0.16)",
            border_radius: box(32, 32, 32, 32, "px", true),
            padding: box(40, 30, 40, 30),
            flex_direction: "column",
            flex_gap: gap(26),
          },
          [
            innerContainer(
              {
                flex_direction: "row",
                flex_wrap: "wrap",
                flex_justify_content: "space-between",
                flex_align_items: "flex-end",
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeHeading({
                  title: "یادداشت مهمانان آرکا",
                  tag: "h2",
                  color: "#1A0F14",
                  fontFamily: "Lalezar",
                  size: 46,
                  sizeMobile: 32,
                  weight: "400",
                }),
                nativeText({
                  html: `<p style="margin:0;opacity:0.82;">نظرات واقعی ثبت‌شده پس از مراجعه</p>`,
                  color: "#1A0F14",
                  size: 13,
                }),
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
              testimonials.map((t) =>
                innerContainer(
                  {
                    width: { unit: "%", size: 31.8 },
                    width_tablet: { unit: "%", size: 48.5 },
                    width_mobile: { unit: "%", size: 100 },
                    background_background: "classic",
                    background_color: "#FFFFFF",
                    border_border: "solid",
                    border_width: box(1, 1, 1, 1, "px", true),
                    border_color: "rgba(26,15,20,0.15)",
                    border_radius: box(24, 24, 24, 24, "px", true),
                    padding: box(24, 24, 24, 24, "px", true),
                    flex_direction: "column",
                    flex_justify_content: "space-between",
                    flex_gap: gap(16),
                    css_classes: t.cls,
                  },
                  [
                    nativeText({
                      html: `<p style="margin:0;line-height:1.85;">«${t.quote}»</p>`,
                      color: "#1A0F14",
                      size: 14,
                    }),
                    nativeText({
                      html: `<div style="border-top:1px solid rgba(26,15,20,0.12);padding-top:12px;"><strong style="display:block;font-size:13px;">${t.name}</strong><span style="font-size:11px;color:#E8546B;">${t.srv}</span></div>`,
                      color: "#1A0F14",
                      size: 12,
                    }),
                  ]
                )
              )
            ),
          ]
        ),
      ]
    ),

    // 12. NATIVE Sage Style-Quiz Banner
    container(
      {
        _element_id: "beauty-quiz-banner",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(14, 20, 24, 20),
      },
      [
        innerContainer(
          {
            background_background: "classic",
            background_color: "#8A9A6B",
            border_radius: box(30, 30, 30, 30, "px", true),
            padding: box(34, 40, 34, 40),
            flex_direction: "row",
            flex_wrap: "wrap",
            flex_align_items: "center",
            flex_justify_content: "space-between",
            flex_gap: gap(20),
          },
          [
            innerContainer(
              {
                width: { unit: "%", size: 65 },
                width_mobile: { unit: "%", size: 100 },
                flex_direction: "column",
                flex_gap: gap(8),
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeHeading({
                  title: "پیشنهاد هوشمند استایلینگ",
                  tag: "span",
                  color: "#F4EBDD",
                  size: 12,
                  weight: "700",
                }),
                nativeHeading({
                  title: "هنوز مطمئن نیستید کدام پکیج زیبایی مناسب چهره شماست؟",
                  tag: "h2",
                  color: "#FFFFFF",
                  fontFamily: "Lalezar",
                  size: 36,
                  sizeMobile: 24,
                  weight: "400",
                  lineHeight: 1.25,
                }),
              ]
            ),
            nativeButton({
              text: "انجام آزمون ۶۰ ثانیه‌ای و رزرو مشاوره",
              url: "#beauty-booking",
              bg: "#1A0F14",
              color: "#F4EBDD",
              radius: 99,
              pad: [14, 26, 14, 26],
              size: 13,
              cssClass: "arka-inline-w",
            }),
          ]
        ),
      ]
    ),

    // 13. NATIVE Elementor Accordion FAQ Section
    container(
      {
        _element_id: "beauty-faq",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(36, 20, 28, 20),
        flex_direction: "column",
        flex_gap: gap(18),
      },
      [
        nativeHeading({
          title: "پرسش‌های پرتکرار مراجعه‌کنندگان",
          tag: "h2",
          color: "#1A0F14",
          fontFamily: "Lalezar",
          size: 30,
          weight: "400",
        }),
        nativeAccordion({
          titleColor: "#1A0F14",
          titleBg: "#FFFFFF",
          activeColor: "#E8546B",
          contentBg: "#FFFFFF",
          contentColor: "#1A0F14",
          tabs: [
            {
              _id: "bf1",
              tab_title: "چقدر زودتر باید برای رزرو عروس یا خدمات رنگ اقدام کنم؟",
              tab_content: "<p>برای پکیج عروس حداقل ۴ تا ۶ هفته قبل و برای خدمات تخصصی رنگ و فیشیال ۳ تا ۵ روز پیش از زمان دلخواه نوبت خود را ثبت کنید.</p>",
            },
            {
              _id: "bf2",
              tab_title: "آیا برند محصولات آرایشی و مراقبتی قابل مشاهده است؟",
              tab_content: "<p>بله، تمامی پالت‌ها، سرم‌ها و ابزارها پیش از شروع کار روی میز استایلینگ به شما معرفی می‌شوند و ضدعفونی کامل ابزارها در حضور مراجعه‌کننده انجام می‌شود.</p>",
            },
            {
              _id: "bf3",
              tab_title: "اگر بخواهم پیش از رزرو قطعی مشاوره بگیرم چطور هماهنگ کنم؟",
              tab_content: "<p>از طریق فرم انتهای صفحه زمان مورد نظرتان را انتخاب کنید تا پیام آماده در واتساپ برایتان باز شود و مشاوره رایگان تلفنی دریافت کنید.</p>",
            },
          ],
        }),
      ]
    ),

    // 14. 4-Step Interactive Booking Wizard
    sectionWrapper(
      bg,
      customWidget("arka-interactive-tools", {
        section_id: "beauty-booking",
        tool_type: "beauty_booking",
        kicker: "رزرو نوبت آنلاین",
        title: "رزرو نوبت ۴ مرحله‌ای آتلیه آرکا",
        subtitle: "خدمت، متخصص و زمان دلخواه خود را انتخاب کنید تا پیام رزرو در واتساپ آماده شود.",
        whatsapp_phone: "989123456789",
        booking_services_csv: "میکاپ و کانتور ادیتوریال,رنگ و لایت و استایلینگ مو,اسپا و تراپی پوست شیشه‌ای,طراحی هندسی ابرو و مژه,پکیج جامع عروس آرکا",
        booking_stylists_csv: "مهتا کریمی (میکاپ),آیدا سپهری (مو),سارا نصیری (پوست)",
        section_bg: bg,
        box_bg: "#FFFFFF",
        box_text: "#1A0F14",
        accent_color: "#E8546B",
      }),
      0
    ),

    // 15. NATIVE Beauty Dark Footer + Giant Lalezar Brandmark
    container(
      {
        _element_id: "footer",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: "#1A0F14",
        padding: box(60, 20, 36, 20),
        flex_direction: "column",
        flex_gap: gap(36),
      },
      [
        innerContainer(
          {
            flex_direction: "row",
            flex_wrap: "wrap",
            flex_justify_content: "space-between",
            flex_align_items: "center",
            flex_gap: gap(32),
            padding: box(0, 0, 0, 0, "px", true),
          },
          [
            innerContainer(
              {
                width: { unit: "%", size: 46 },
                width_mobile: { unit: "%", size: 100 },
                flex_direction: "column",
                flex_gap: gap(12),
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeHeading({
                  title: "نشانی و ساعات پذیرش",
                  tag: "h3",
                  color: "#F6A87C",
                  fontFamily: "Lalezar",
                  size: 34,
                  weight: "400",
                }),
                nativeText({
                  html: `<p style="margin:0 0 8px;">📍 تهران، خیابان فرشته، کوچه رز، پلاک ۱۸، طبقه سوم</p><p style="margin:0;opacity:0.78;">شنبه تا پنج‌شنبه · ۱۰:۰۰ تا ۲۰:۰۰</p>`,
                  color: "#F4EBDD",
                  size: 14,
                }),
                nativeText({
                  html: `<div style="display:flex;flex-wrap:wrap;gap:18px;font-weight:800;padding-top:6px;"><a href="tel:09123456789" style="color:#F6A87C;">📞 ۰۹۱۲۳۴۵۶۷۸۹</a><span style="color:#F4EBDD;">📷 @arka.demo</span></div>`,
                  color: "#F4EBDD",
                  size: 14,
                }),
              ]
            ),
            innerContainer(
              {
                width: { unit: "%", size: 48 },
                width_mobile: { unit: "%", size: 100 },
                height: { unit: "px", size: 220 },
                background_background: "classic",
                background_color: "#26161D",
                border_border: "solid",
                border_width: box(1, 1, 1, 1, "px", true),
                border_color: "rgba(255,255,255,0.16)",
                border_radius: box(28, 28, 28, 28, "px", true),
                padding: box(20, 20, 20, 20, "px", true),
                flex_justify_content: "flex-end",
              },
              [
                nativeText({
                  html: `<div style="position:relative;"><svg viewBox="0 0 400 130" style="width:100%;height:110px;opacity:0.4;display:block;"><path d="M 0,30 Q 140,70 400,20" fill="none" stroke="#F6A87C" stroke-width="3"/><path d="M 40,120 Q 180,60 360,100" fill="none" stroke="#E8546B" stroke-width="2.5"/><circle cx="202" cy="64" r="12" fill="#E8546B"/></svg><div style="background:rgba(26,15,20,0.92);padding:10px 16px;border-radius:12px;border:1px solid rgba(255,255,255,0.18);font-size:12px;font-weight:700;color:#F4EBDD;">تهران · فرشته · کوچه رز · پلاک ۱۸ (جای پارک اختصاصی مهمانان)</div></div>`,
                  color: "#F4EBDD",
                  size: 12,
                }),
              ]
            ),
          ]
        ),
        innerContainer(
          {
            border_border: "solid",
            border_width: box(1, 0, 0, 0),
            border_color: "rgba(255,255,255,0.12)",
            padding: box(26, 0, 0, 0),
          },
          [
            nativeHeading({
              title: "خانه زیبایی آرکا",
              tag: "h2",
              align: "center",
              color: "#F4EBDD",
              fontFamily: "Lalezar",
              size: 112,
              sizeMobile: 48,
              weight: "400",
              lineHeight: 1,
            }),
          ]
        ),
      ]
    ),
  ];

  return serializeTemplate("خانه زیبایی آرکا", nodes);
}

export function buildGoldTemplate(): string {
  const bg = "#081C26";

  const craftStations = [
    {
      num: "۰۱",
      title: "گداخت و پالایش شمش",
      sub: "تضمین خلوص ۷۵۰ و ۹۹۵",
      desc: "آغاز هر اثر با ذوب شمش خالص در کوره القایی و آلیاژسازی دقیق با مس و نقره عیار استاندارد برای دستیابی به رنگ طلایی گرم و ماندگار است.",
    },
    {
      num: "۰۲",
      title: "مفتول‌کشی و شکل‌دهی موم",
      sub: "هندسه ترنج و اسلیمی",
      desc: "طرح اولیه ابتدا با مداد زرگری روی کاغذ پوستی ترسیم شده و سپس با دست به مفتول‌های ظریف و قالب‌های دقیق تبدیل می‌شود.",
    },
    {
      num: "۰۳",
      title: "مخراج‌کاری و فیروزه‌نشانی",
      sub: "نصب سنگ بدون چسب",
      desc: "هر نگین فیروزه یا برلیان تنها با فشار چنگک‌های طلا و زیر میکروسکوپ درون خانه خود قفل می‌شود تا در طول سال‌ها جابه‌جا نشود.",
    },
    {
      num: "۰۴",
      title: "پرداخت آینه‌ای و مهر اصالت",
      sub: "ثبت کد استاندارد T",
      desc: "در گام پایانی، سطح اثر با چرخ نمد و پودر الماس جلا داده شده و کد کارگاه آرکا همراه با فاکتور ممهور ثبت می‌گردد.",
    },
  ];

  const charterItems = [
    { icon: "⚖", title: "عیار سنجی لیزری XRF", desc: "تمامی قطعات با برگه آنالیز دقیق و کد ری‌گیری اتحادیه عرضه می‌شوند." },
    { icon: "💎", title: "تفکیک وزن سنگ از طلا", desc: "وزن نگین و فیروزه به‌طور کامل از وزن خالص طلای فاکتور کسر می‌گردد." },
    { icon: "🛡", title: "بازخرید فوری به نرخ روز", desc: "تضمین خرید مجدد تمام ساخته‌های آرکا در لحظه و بدون کسورات پنهان." },
    { icon: "🚚", title: "ارسال امن بیمه شده", desc: "تحویل درب منزل با پیک اختصاصی و پوشش کامل بیمه تا زمان امضای شما." },
  ];

  const nodes: ElementorNode[] = [
    // 1. Gold Ticker + Sticky Nav Header
    sectionWrapper(
      bg,
      customWidget("arka-header", {
        demo_theme: "gold",
        show_promo: "yes",
        promo_text: "نرخ هر گرم طلای ۱۸ عیار: ۶,۴۲۰,۰۰۰ تومان",
        promo_extra_1: "مثقال: ۲۷,۸۱۰,۰۰۰ تومان",
        promo_extra_2: "کد صنفی اتحادیه طلا و جواهر: ۷۵۰-۱۴۰۵",
        logo_text: "طلا و جواهری آرکا",
        logo_sub: "Arka Royal Goldsmith · Est. 1378",
        show_cart: "yes",
        cta_text: "وقت مشاوره گالری",
        cta_url: { url: "#gold-consult" },
        header_bg: bg,
        header_text: "#F5EFE2",
        accent_color: "#C9A24B",
        cta_bg: bg,
        cta_color: "#E7CF8E",
        menu_items: [
          { _id: "gm1", label: "تالارها", url: { url: "#gold-collections" } },
          { _id: "gm2", label: "ویترین آثار", url: { url: "#gold-catalog" } },
          { _id: "gm3", label: "ترازوی قیمت", url: { url: "#gold-calculator" } },
          { _id: "gm4", label: "مراحل زرگری", url: { url: "#gold-craft" } },
          { _id: "gm5", label: "مشاوره VIP", url: { url: "#gold-consult" } },
        ],
      }),
      0
    ),

    // 2. NATIVE Gold Museum Hero Container (with interactive Gold Specimen Switcher Widget)
    container(
      {
        _element_id: "gold-hero",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(56, 20, 56, 20),
        flex_direction: "row",
        flex_wrap: "wrap",
        flex_align_items: "center",
        flex_justify_content: "space-between",
        flex_gap: gap(32),
        css_classes: "arka-gold-hero arka-gold-hero-wrap",
      },
      [
        // Copy Column (RIGHT)
        innerContainer(
          {
            width: { unit: "%", size: 54 },
            width_tablet: { unit: "%", size: 100 },
            width_mobile: { unit: "%", size: 100 },
            flex_direction: "column",
            flex_gap: gap(20),
            padding: box(0, 0, 0, 0, "px", true),
          },
          [
            innerContainer(
              {
                flex_direction: "row",
                flex_wrap: "wrap",
                flex_align_items: "center",
                flex_gap: gap(14),
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeHeading({
                  title: "تاسیس ۱۳۷۸ · بازار بزرگ و فرشته",
                  tag: "span",
                  color: "#E7CF8E",
                  size: 12,
                  weight: "700",
                  cssClass: "arka-inline-w",
                }),
                nativeHeading({
                  title: "XRF 750 / 995 CERTIFIED",
                  tag: "span",
                  color: "#C9A24B",
                  fontFamily: "JetBrains Mono",
                  size: 10,
                  weight: "700",
                  cssClass: "arka-inline-w",
                }),
              ]
            ),
            nativeHeading({
              title: "درخششی که ماندگار می‌شود",
              tag: "h1",
              color: "#E7CF8E",
              fontFamily: "Amiri",
              size: 62,
              sizeMobile: 40,
              weight: "700",
              lineHeight: 1.15,
              cssClass: "gold-foil-text",
            }),
            nativeText({
              html: `<p style="margin:0;opacity:0.86;line-height:1.9;">تداوم هنر زرگری، قلم‌زنی و فیروزه‌کوبی اصیل ایرانی در عیار ۱۸ و ۲۴ با شناسنامه رسمی اصالت و فاکتور تفکیک‌شده اتحادیه.</p>`,
              color: "#F5EFE2",
              size: 16,
            }),
            // Interactive specimen tabs (swaps the native image & heading inside the museum plate!)
            customWidget("arka-showcase-sections", {
              section_mode: "gold-specimen-tabs",
              items: [
                {
                  _id: "gsl1",
                  title: "فیروزه نیشابور ۱۸ عیار",
                  description: "انگشتر ترنج فیروزه نیشابور · عیار ۱۸",
                  image: { url: "gold_hero_craft_1796300285599.jpg" },
                },
                {
                  _id: "gsl2",
                  title: "طوق عروس شاه‌عباسی",
                  description: "سرویس کامل عروس شاه‌عباسی · ۴۲.۸ گرم",
                  image: { url: "gold_bridal_parure_1796300285414.jpg" },
                },
                {
                  _id: "gsl3",
                  title: "شمش ۹۹۵ ضرابخانه",
                  description: "شمش سرمایه‌گذاری ۱۰ گرمی عیار ۲۴",
                  image: { url: "gold_hero_craft_1796300285599.jpg" },
                },
              ],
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
                  text: "مشاهده ویترین آثار",
                  url: "#gold-catalog",
                  bg: "#C9A24B",
                  color: "#081C26",
                  borderColor: "#C9A24B",
                  radius: 0,
                  pad: [13, 24, 13, 24],
                  size: 13,
                  cssClass: "arka-inline-w",
                }),
                nativeButton({
                  text: "محاسبه شفاف فاکتور",
                  url: "#gold-calculator",
                  bg: "transparent",
                  color: "#E7CF8E",
                  borderColor: "#C9A24B",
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

        // Museum Plate Visual Column (LEFT)
        innerContainer(
          {
            width: { unit: "%", size: 42 },
            width_tablet: { unit: "%", size: 100 },
            width_mobile: { unit: "%", size: 100 },
            padding: box(14, 14, 14, 14, "px", true),
            flex_direction: "column",
            flex_gap: gap(14),
            css_classes: "arka-gold-plate-con",
          },
          [
            nativeImage({
              filename: "gold_hero_craft_1796300285599.jpg",
              heightPx: 390,
              radius: 0,
              cssClass: "arka-gold-plate-img",
            }),
            innerContainer(
              {
                flex_direction: "column",
                flex_gap: gap(6),
                padding: box(2, 6, 4, 6),
              },
              [
                nativeHeading({
                  title: "انگشتر ترنج فیروزه نیشابور · عیار ۱۸",
                  tag: "h3",
                  color: "#E7CF8E",
                  fontFamily: "Amiri",
                  size: 23,
                  weight: "700",
                  cssClass: "arka-gold-plate-title",
                }),
                innerContainer(
                  {
                    flex_direction: "row",
                    flex_justify_content: "space-between",
                    flex_align_items: "center",
                    padding: box(0, 0, 0, 0, "px", true),
                  },
                  [
                    nativeText({
                      html: `<p style="margin:0;opacity:0.75;">تضمین عیارسنجی دقیق و شناسنامه رسمی اتحادیه</p>`,
                      color: "#F5EFE2",
                      size: 12,
                    }),
                    nativeHeading({
                      title: "AU 750 · ۱۹۹۹",
                      tag: "span",
                      color: "#C9A24B",
                      fontFamily: "JetBrains Mono",
                      size: 11,
                      weight: "700",
                      cssClass: "arka-inline-w",
                    }),
                  ]
                ),
              ]
            ),
          ]
        ),
      ]
    ),

    // 3. Stories w/ Eslimi Divider
    sectionWrapper(
      bg,
      customWidget("arka-stories", {
        section_title: "روایت کارگاه و آزمایشگاه عیارسنجی",
        section_subtitle: "گزارش ساخت، فیروزه‌کوبی و شمش ۲۴ عیار",
        section_bg: bg,
        text_color: "#F5EFE2",
        ring_color: "#C9A24B",
        show_eslimi_divider: "yes",
        stories: [
          { _id: "gs1", title: "سرویس فیروزه", cover: { url: "gold_hero_craft_1796300285599.jpg" }, slide_sub: "کارگاه استاد شریفیان · عیار ۱۸", caption: "شبکه‌کاری دست‌ساز با مفتول‌های ۰٫۴ میلی‌متری طلای ۷۵۰ و نگین‌های اصیل فیروزه عجمی.", cta_text: "مشاهده گالری محصولات", cta_url: { url: "#gold-catalog" } },
          { _id: "gs2", title: "سرویس عروس", cover: { url: "gold_bridal_parure_1796300285414.jpg" }, slide_sub: "ویژه مراسم ۱۴۰۵", caption: "طراحی متقارن اسلیمی با قابلیت تنظیم وزن بین ۳۵ تا ۶۵ گرم بر اساس بودجه عروس.", cta_text: "درخواست مشاوره عروس", cta_url: { url: "#gold-consult" } },
          { _id: "gs3", title: "عیارسنجی XRF", cover: { url: "gold_hero_craft_1796300285599.jpg" }, slide_sub: "آزمایشگاه ری‌گیری آرکا", caption: "تمامی قطعات پیش از مهر نهایی تحت آزمون ری‌گیری و طیف‌سنجی XRF قرار می‌گیرند.", cta_text: "محاسبه دقیق قیمت طلا", cta_url: { url: "#gold-calculator" } },
          { _id: "gs4", title: "شمش ۲۴ عیار", cover: { url: "gold_bridal_parure_1796300285414.jpg" }, slide_sub: "از ۱ تا ۵۰ گرم · عیار ۹۹۵", caption: "مناسب هدیه ماندگار و سرمایه‌گذاری با تضمین بازخرید در لحظه بدون کسر هزینه اضافی.", cta_text: "مشاهده طرح پس‌انداز", cta_url: { url: "#gold-savings" } },
        ],
      }),
      0
    ),

    // 4. 7-Cell Toranj Collections Ledger
    sectionWrapper(
      bg,
      customWidget("arka-banners-categories", {
        section_id: "gold-collections",
        display_mode: "gold-collections",
        section_kicker: "فهرست هفت‌گانه آثار گالری",
        section_title: "تالارهای کلکسیون آرکا",
        view_all_text: "مشاهده کل ویترین ‹",
        view_all_url: { url: "#gold-catalog" },
        section_bg: bg,
        section_text: "#F5EFE2",
        section_accent: "#C9A24B",
        items: [
          { _id: "gc1", title: "انگشتر", subtitle: "۲۸ اثر", filter_val: "انگشتر", link_url: { url: "#gold-catalog" } },
          { _id: "gc2", title: "گردنبند", subtitle: "۱۹ اثر", filter_val: "گردنبند", link_url: { url: "#gold-catalog" } },
          { _id: "gc3", title: "دستبند", subtitle: "۲۴ اثر", filter_val: "دستبند", link_url: { url: "#gold-catalog" } },
          { _id: "gc4", title: "گوشواره", subtitle: "۲۲ اثر", filter_val: "گوشواره", link_url: { url: "#gold-catalog" } },
          { _id: "gc5", title: "سرویس عروس", subtitle: "۱۱ اثر", filter_val: "سرویس عروس", link_url: { url: "#gold-catalog" } },
          { _id: "gc6", title: "النگو", subtitle: "۱۶ اثر", filter_val: "النگو", link_url: { url: "#gold-catalog" } },
          { _id: "gc7", title: "سکه و شمش", subtitle: "۹ اثر", filter_val: "سکه و شمش", link_url: { url: "#gold-catalog" } },
        ],
      }),
      0
    ),

    // 5. Museum Pieces Catalog
    sectionWrapper(
      bg,
      customWidget("arka-woo-products", {
        section_id: "gold-catalog",
        section_kicker: "گزیده آثار دارای شناسنامه اصالت",
        section_title: "ویترین موزه طلا و جواهر",
        data_source: "hybrid",
        woo_limit: 6,
        card_variant: "gold-catalog",
        columns: 3,
        show_filters: "yes",
        filter_tabs_csv: "همه,انگشتر,سرویس عروس,دستبند,گوشواره,النگو,سکه و شمش",
        show_karat_filters: "yes",
        section_bg: bg,
        text_color: "#F5EFE2",
        accent_color: "#C9A24B",
        btn_bg: "#C9A24B",
        btn_color: "#081C26",
        price_color: "#E7CF8E",
        items: [
          { _id: "gp1", title: "انگشتر ترنج فیروزه نیشابور", brand_or_cat: "انگشتر", subtitle: "شبکه‌کاری دست‌ساز با مفتول طلای ۱۸ عیار و نگین تراش‌خورده فیروزه اصیل نیشابور.", karat: 18, weight_g: "6.4", irc_or_badge: "ARK-750-104", price: 51060000, old_price: 0, image: { url: "gold_hero_craft_1796300285599.jpg" }, btn_text: "افزودن / سفارش" },
          { _id: "gp2", title: "سرویس کامل عروس شاه‌عباسی", brand_or_cat: "سرویس عروس", subtitle: "طراحی قرینه الهام‌گرفته از شمسه و اسلیمی دوره صفویه، شامل گردنبند و گوشواره.", karat: 18, weight_g: "42.8", irc_or_badge: "ARK-750-209", price: 348240000, old_price: 0, image: { url: "gold_bridal_parure_1796300285414.jpg" }, btn_text: "افزودن / سفارش" },
          { _id: "gp3", title: "دستبند شبکه‌باف خورجینی", brand_or_cat: "دستبند", subtitle: "قفل ضامن‌دار دولایه با انعطاف بالا روی مچ و حاشیه مرواریددوزی طلایی.", karat: 18, weight_g: "18.5", irc_or_badge: "ARK-750-318", price: 149120000, old_price: 0, image: { url: "gold_hero_craft_1796300285599.jpg" }, btn_text: "افزودن / سفارش" },
          { _id: "gp4", title: "شمش سرمایه‌گذاری ۱۰ گرمی آرکا", brand_or_cat: "سکه و شمش", subtitle: "شمش طلای ۲۴ عیار در کارت وکیوم ضدجعل با کد رهگیری استاندارد و گواهی عیارسنجی.", karat: 24, weight_g: "10.0", irc_or_badge: "ARK-995-401", price: 92490000, old_price: 0, image: { url: "gold_bridal_parure_1796300285414.jpg" }, btn_text: "افزودن / سفارش" },
          { _id: "gp5", title: "گوشواره آویز انار زرین", brand_or_cat: "گوشواره", subtitle: "عیار ۲۱ خلیجی با درخشش زرد عمیق و قفل میخی ایمن دست‌ساز.", karat: 21, weight_g: "8.2", irc_or_badge: "ARK-875-512", price: 74910000, old_price: 0, image: { url: "gold_hero_craft_1796300285599.jpg" }, btn_text: "افزودن / سفارش" },
          { _id: "gp6", title: "النگو آینه‌ای گیسوبافت (جفت)", brand_or_cat: "النگو", subtitle: "مقاوم در برابر تغییر فرم با تراش لیزری چندوجهی برای انعکاس بیشینه نور.", karat: 18, weight_g: "21.4", irc_or_badge: "ARK-750-607", price: 162540000, old_price: 0, image: { url: "gold_bridal_parure_1796300285414.jpg" }, btn_text: "افزودن / سفارش" },
        ],
      }),
      0
    ),

    // 6. Gold Calculator
    sectionWrapper(
      bg,
      customWidget("arka-interactive-tools", {
        section_id: "gold-calculator",
        tool_type: "gold_calculator",
        kicker: "شفافیت کامل پیش از خرید",
        title: "ترازوی محاسبه دقیق نرخ و اجرت اتحادیه",
        subtitle: "با تفکیک شفاف ارزش طلای خام، اجرت ساخت، سود قانونی و مالیات فقط بر اجرت و سود.",
        gold_base_price: 6420000,
        section_bg: bg,
        box_bg: "#F5EFE2",
        box_text: "#081C26",
        accent_color: "#C9A24B",
      }),
      0
    ),

    // 7. NATIVE Gold Bridal Monograph Crimson Container
    container(
      {
        _element_id: "gold-bridal",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: "#3D0C16",
        border_border: "solid",
        border_width: box(1, 0, 1, 0),
        border_color: "rgba(201,162,75,0.45)",
        padding: box(64, 20, 64, 20),
        flex_direction: "row",
        flex_wrap: "wrap",
        flex_align_items: "center",
        flex_justify_content: "space-between",
        flex_gap: gap(36),
        css_classes: "arka-gold-hero-wrap",
      },
      [
        innerContainer(
          {
            width: { unit: "%", size: 39 },
            width_tablet: { unit: "%", size: 100 },
            width_mobile: { unit: "%", size: 100 },
            padding: box(0, 0, 0, 0, "px", true),
          },
          [
            nativeImage({
              filename: "gold_bridal_parure_1796300285414.jpg",
              cssClass: "arka-gold-arch",
            }),
          ]
        ),
        innerContainer(
          {
            width: { unit: "%", size: 56 },
            width_tablet: { unit: "%", size: 100 },
            width_mobile: { unit: "%", size: 100 },
            flex_direction: "column",
            flex_gap: gap(18),
            padding: box(0, 0, 0, 0, "px", true),
          },
          [
            nativeHeading({
              title: "تالار تشریفات و سرویس عروس",
              tag: "span",
              color: "#E7CF8E",
              size: 12,
              weight: "800",
            }),
            nativeHeading({
              title: "شکوه عروسی ایرانی در طوق‌های زرین آرکا",
              tag: "h2",
              color: "#F5EFE2",
              fontFamily: "Amiri",
              size: 52,
              sizeMobile: 34,
              weight: "700",
              lineHeight: 1.16,
            }),
            nativeText({
              html: `<p style="margin:0;opacity:0.86;line-height:1.9;">هر سرویس عروس در گالری آرکا بر اساس قد، یقه لباس و رنگ پوست شما شخصی‌سازی می‌شود و همراه با فاکتور مهرشده و گواهی تعویض بدون کسر اجرت ارائه می‌گردد.</p>`,
              color: "#F5EFE2",
              size: 15,
            }),
            innerContainer(
              {
                background_background: "classic",
                background_color: "rgba(0,0,0,0.28)",
                border_border: "solid",
                border_width: box(1, 1, 1, 1, "px", true),
                border_color: "rgba(201,162,75,0.4)",
                padding: box(0, 0, 0, 0, "px", true),
                flex_direction: "row",
                flex_wrap: "wrap",
              },
              [
                innerContainer(
                  {
                    width: { unit: "%", size: 50 },
                    width_mobile: { unit: "%", size: 100 },
                    padding: box(18, 18, 18, 18, "px", true),
                    flex_direction: "column",
                    flex_gap: gap(6),
                    css_classes: "arka-gold-left-border",
                  },
                  [
                    nativeHeading({ title: "پرو اختصاصی در سالن VIP", tag: "div", color: "#E7CF8E", size: 14, weight: "800" }),
                    nativeText({ html: `<p style="margin:0;opacity:0.82;">امکان امتحان مدل‌ها با نورپردازی شبیه تالار و تنظیم طول قفل</p>`, color: "#F5EFE2", size: 12 }),
                  ]
                ),
                innerContainer(
                  {
                    width: { unit: "%", size: 50 },
                    width_mobile: { unit: "%", size: 100 },
                    padding: box(18, 18, 18, 18, "px", true),
                    flex_direction: "column",
                    flex_gap: gap(6),
                  },
                  [
                    nativeHeading({ title: "تعویض بدون کسر اجرت تا ۳۰ روز", tag: "div", color: "#E7CF8E", size: 14, weight: "800" }),
                    nativeText({ html: `<p style="margin:0;opacity:0.82;">ویژه خریداران سرویس کامل عروس و داماد با حفظ نرخ روز</p>`, color: "#F5EFE2", size: 12 }),
                  ]
                ),
              ]
            ),
          ]
        ),
      ]
    ),

    // 8. NATIVE Gold Craft 4-Station Dark Table Container
    container(
      {
        _element_id: "gold-craft",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(48, 20, 28, 20),
        flex_direction: "column",
        flex_gap: gap(20),
      },
      [
        innerContainer(
          { flex_direction: "column", flex_gap: gap(4), padding: box(0, 0, 0, 0, "px", true) },
          [
            nativeHeading({ title: "مسیر آفرینش در کارگاه", tag: "span", color: "#C9A24B", size: 12, weight: "800" }),
            nativeHeading({ title: "از گداخت شمش تا مهر اصالت", tag: "h2", color: "#F5EFE2", fontFamily: "Amiri", size: 36, sizeMobile: 26, weight: "700" }),
          ]
        ),
        innerContainer(
          {
            background_background: "classic",
            background_color: "#06141B",
            border_border: "solid",
            border_width: box(1, 1, 1, 1, "px", true),
            border_color: "rgba(201,162,75,0.28)",
            padding: box(0, 0, 0, 0, "px", true),
            flex_direction: "row",
            flex_wrap: "wrap",
          },
          craftStations.map((cs, idx) =>
            innerContainer(
              {
                width: { unit: "%", size: 25 },
                width_tablet: { unit: "%", size: 50 },
                width_mobile: { unit: "%", size: 100 },
                padding: box(22, 22, 22, 22, "px", true),
                flex_direction: "column",
                flex_gap: gap(10),
                css_classes: idx > 0 ? "arka-gold-right-border" : "",
              },
              [
                nativeHeading({
                  title: cs.num,
                  tag: "span",
                  color: "#C9A24B",
                  fontFamily: "JetBrains Mono",
                  size: 13,
                  weight: "700",
                }),
                nativeHeading({
                  title: cs.title,
                  tag: "h3",
                  color: "#F5EFE2",
                  size: 16,
                  weight: "800",
                }),
                nativeHeading({
                  title: cs.sub,
                  tag: "span",
                  color: "#E7CF8E",
                  size: 11,
                  weight: "700",
                }),
                nativeText({
                  html: `<p style="margin:0;opacity:0.78;line-height:1.85;">${cs.desc}</p>`,
                  color: "#F5EFE2",
                  size: 12,
                }),
              ]
            )
          )
        ),
      ]
    ),

    // 9. NATIVE Gold Charter Parchment 4-Col Seal Container
    container(
      {
        _element_id: "gold-charter",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(24, 20, 28, 20),
      },
      [
        innerContainer(
          {
            background_background: "classic",
            background_color: "#F5EFE2",
            border_border: "solid",
            border_width: box(1, 1, 1, 1, "px", true),
            border_color: "#C9A24B",
            padding: box(32, 28, 32, 28),
            flex_direction: "column",
            flex_gap: gap(22),
          },
          [
            innerContainer(
              { flex_direction: "column", flex_gap: gap(4), padding: box(0, 0, 0, 0, "px", true) },
              [
                nativeHeading({ title: "منشور اعتماد گالری", tag: "span", color: "#3D0C16", size: 12, weight: "800" }),
                nativeHeading({ title: "چهار تعهد طلایی آرکا در فاکتور رسمی", tag: "h2", color: "#081C26", fontFamily: "Amiri", size: 34, sizeMobile: 24, weight: "700" }),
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
              charterItems.map((ch) =>
                innerContainer(
                  {
                    width: { unit: "%", size: 23.5 },
                    width_tablet: { unit: "%", size: 48.5 },
                    width_mobile: { unit: "%", size: 100 },
                    border_border: "solid",
                    border_width: box(1, 0, 0, 0),
                    border_color: "rgba(8,28,38,0.16)",
                    padding: box(16, 4, 4, 4),
                    flex_direction: "column",
                    flex_gap: gap(8),
                  },
                  [
                    nativeHeading({ title: ch.icon, tag: "span", color: "#3D0C16", size: 24 }),
                    nativeHeading({ title: ch.title, tag: "h3", color: "#081C26", size: 15, weight: "900" }),
                    nativeText({ html: `<p style="margin:0;opacity:0.8;line-height:1.8;">${ch.desc}</p>`, color: "#081C26", size: 12 }),
                  ]
                )
              )
            ),
          ]
        ),
      ]
    ),

    // 10. Gold Monthly Savings Planner
    sectionWrapper(
      bg,
      customWidget("arka-interactive-tools", {
        section_id: "gold-savings",
        tool_type: "gold_savings",
        kicker: "برنامه‌ریزی سرمایه امن",
        title: "شبیه‌ساز اندوخته تدریجی طلا و شمش",
        subtitle: "مبلغ پس‌انداز ماهانه و مدت سرمایه‌گذاری را تنظیم کنید تا معادل گرم طلای ۱۸ عیار تحویلی محاسبه شود.",
        gold_base_price: 6420000,
        section_bg: bg,
        box_bg: "#3D0C16",
        box_text: "#F5EFE2",
        accent_color: "#C9A24B",
      }),
      0
    ),

    // 11. VIP Consultation & Reviews
    sectionWrapper(
      bg,
      customWidget("arka-interactive-tools", {
        section_id: "gold-consult",
        tool_type: "gold_consultation",
        kicker: "تجربه خریداران گالری",
        title: "رزرو وقت مشاوره VIP و سفارش ساخت",
        subtitle: "زمان مناسب برای بازدید حضوری در شعبه فرشته یا مشاوره تصویری را ثبت کنید.",
        whatsapp_phone: "989123456789",
        section_bg: bg,
        box_bg: "#06141B",
        box_text: "#F5EFE2",
        accent_color: "#C9A24B",
        routines: [
          { _id: "gt1", tab_label: "دکتر همایون صدیقی", meta_tag: "تهران · الهیه", step_items: "شفافیت فاکتور و تفکیک دقیق وزن سنگ و طلا در گالری آرکا مثال‌زدنی است. سرویس نامزدی دخترم دقیقاً سر موعد تحویل داده شد." },
          { _id: "gt2", tab_label: "خانم فروغ معتمدی", meta_tag: "اصفهان", step_items: "ظرافت قلم‌زنی و قفل‌های محکم دستبندها نشان می‌دهد هنوز زرگری اصیل ایرانی زنده است." },
        ],
      }),
      0
    ),

    // 12. NATIVE Gold 3-Col Colophon Footer
    container(
      {
        _element_id: "footer",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: "#051118",
        border_border: "solid",
        border_width: box(1, 0, 0, 0),
        border_color: "rgba(201,162,75,0.38)",
        padding: box(48, 20, 48, 20),
        flex_direction: "row",
        flex_wrap: "wrap",
        flex_justify_content: "space-between",
        flex_gap: gap(28),
      },
      [
        innerContainer(
          {
            width: { unit: "%", size: 32 },
            width_mobile: { unit: "%", size: 100 },
            flex_direction: "column",
            flex_gap: gap(10),
            padding: box(0, 0, 0, 0, "px", true),
          },
          [
            nativeHeading({
              title: "طلا و جواهری آرکا",
              tag: "h3",
              color: "#E7CF8E",
              fontFamily: "Amiri",
              size: 32,
              weight: "700",
            }),
            nativeText({
              html: `<p style="margin:0;opacity:0.78;line-height:1.85;">تمامی معاملات با فاکتور رسمی اتحادیه، مهر استاندارد T و گواهی عیارسنجی XRF انجام می‌شود.</p>`,
              color: "#F5EFE2",
              size: 12,
            }),
          ]
        ),
        innerContainer(
          {
            width: { unit: "%", size: 32 },
            width_mobile: { unit: "%", size: 100 },
            flex_direction: "column",
            flex_gap: gap(6),
            padding: box(0, 20, 0, 0),
            css_classes: "arka-gold-footer-col",
          },
          [
            nativeHeading({ title: "نشانی شعب و ساعت پذیرش", tag: "div", color: "#E7CF8E", size: 12, weight: "800" }),
            nativeText({
              html: `<p style="margin:0 0 6px;opacity:0.86;">📍 تهران، بازار بزرگ (سرای زرگران پلاک ۲۴) و گالری فرشته</p><p style="margin:0;opacity:0.68;">شنبه تا پنج‌شنبه · ۱۰:۳۰ تا ۱۹:۳۰</p>`,
              color: "#F5EFE2",
              size: 12,
            }),
          ]
        ),
        innerContainer(
          {
            width: { unit: "%", size: 30 },
            width_mobile: { unit: "%", size: 100 },
            flex_direction: "column",
            flex_gap: gap(6),
            padding: box(0, 20, 0, 0),
            css_classes: "arka-gold-footer-col",
          },
          [
            nativeHeading({ title: "ارتباط مستقیم گالری", tag: "div", color: "#E7CF8E", size: 12, weight: "800" }),
            nativeText({
              html: `<p style="margin:0 0 6px;font-weight:800;">📞 ۰۹۱۲۳۴۵۶۷۸۹</p><p style="margin:0 0 6px;opacity:0.75;">اینستاگرام: @arka.demo</p><p style="margin:0;color:#2BA8A0;font-weight:800;">کد صنفی اتحادیه طلا و جواهر: ۷۵۰-۱۴۰۵</p>`,
              color: "#F5EFE2",
              size: 12,
            }),
          ]
        ),
      ]
    ),
  ];

  return serializeTemplate("طلا و جواهری آرکا", nodes);
}
