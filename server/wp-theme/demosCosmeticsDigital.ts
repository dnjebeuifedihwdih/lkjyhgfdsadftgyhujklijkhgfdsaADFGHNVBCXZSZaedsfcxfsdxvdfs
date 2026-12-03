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
  buildTrustStripContainer,
  COSMETICS_ALL_PRODUCTS,
  DIGITAL_ALL_PRODUCTS,
  serializeTemplate,
} from "./elementorSchema";

function promoCardDuo(opts: {
  subtitle: string;
  title: string;
  btnText: string;
  url: string;
  image: string;
  bg: string;
  textColor: string;
  accentColor: string;
  btnBg: string;
  btnTextColor: string;
}): ElementorNode {
  return innerContainer(
    {
      width: { unit: "%", size: 48.8 },
      width_tablet: { unit: "%", size: 48.8 },
      width_mobile: { unit: "%", size: 100 },
      background_background: "classic",
      background_color: opts.bg,
      border_border: "solid",
      border_width: box(1, 1, 1, 1, "px", true),
      border_color: "rgba(0,0,0,0.08)",
      border_radius: box(18, 18, 18, 18, "px", true),
      padding: box(22, 22, 22, 22, "px", true),
      flex_direction: "row",
      flex_wrap: "wrap",
      flex_align_items: "center",
      flex_justify_content: "space-between",
      flex_gap: gap(16),
    },
    [
      innerContainer(
        {
          width: { unit: "%", size: 54 },
          width_mobile: { unit: "%", size: 100 },
          flex_direction: "column",
          flex_gap: gap(10),
          padding: box(0, 0, 0, 0, "px", true),
        },
        [
          nativeHeading({
            title: opts.subtitle,
            tag: "span",
            color: opts.accentColor,
            size: 11,
            weight: "800",
          }),
          nativeHeading({
            title: opts.title,
            tag: "h3",
            color: opts.textColor,
            size: 18,
            weight: "900",
            lineHeight: 1.4,
          }),
          nativeButton({
            text: `${opts.btnText} ‹`,
            url: opts.url,
            bg: opts.btnBg,
            color: opts.btnTextColor,
            radius: 9,
            pad: [8, 14, 8, 14],
            size: 11,
          }),
        ]
      ),
      innerContainer(
        {
          width: { unit: "%", size: 41 },
          width_mobile: { unit: "%", size: 100 },
          padding: box(0, 0, 0, 0, "px", true),
        },
        [
          nativeImage({
            filename: opts.image,
            heightPx: 168,
            radius: 12,
          }),
        ]
      ),
    ]
  );
}

export function buildCosmeticsTemplate(): string {
  const bg = "#F8F7F8";
  const nodes: ElementorNode[] = [
    // 1. Header
    sectionWrapper(
      "#FFFFFF",
      customWidget("arka-header", {
        demo_theme: "cosmetics",
        show_promo: "",
        logo_text: "آرکا",
        logo_sub: "ARKA",
        show_search: "yes",
        search_placeholder: "دنبال چی هستی؟ نام کرم، سرم، رژلب یا برند را بنویس...",
        show_account: "yes",
        account_text: "حساب کاربری",
        account_url: { url: "#footer" },
        show_cart: "yes",
        cta_text: "سبد خرید",
        cat_btn_text: "دسته‌بندی‌ها",
        subnav_note: "ارسال رایگان سفارش‌های بالای ۱٬۸۰۰٬۰۰۰ تومان",
        header_bg: "#FFFFFF",
        header_text: "#171416",
        accent_color: "#9F1239",
        cta_bg: "#171416",
        cta_color: "#FFFFFF",
        menu_items: [
          { _id: "cm1", label: "فروشگاه", url: { url: "#cosmetics-catalog" } },
          { _id: "cm2", label: "شگفت‌انگیزها", url: { url: "#cosmetics-amazing" } },
          { _id: "cm3", label: "روتین پوستی", url: { url: "#cosmetics-routine" } },
          { _id: "cm4", label: "مراقبت پوست", url: { url: "#cosmetics-skincare" } },
          { _id: "cm5", label: "عطر و بدن", url: { url: "#cosmetics-makeup" } },
        ],
      }),
      0
    ),

    // 2. Brand Circles Strip
    sectionWrapper(
      bg,
      customWidget("arka-banners-categories", {
        section_id: "brands",
        display_mode: "brand-circles",
        section_title: "",
        section_bg: bg,
        section_text: "#171416",
        section_accent: "#9F1239",
        items: [
          { _id: "b1", title: "لومین اسکین", latin_badge: "LUMIN", filter_val: "مراقبت پوست", bg_color: "#171416", text_color: "#FFFFFF", link_url: { url: "#cosmetics-catalog" } },
          { _id: "b2", title: "میسون بوته", latin_badge: "MAISON", filter_val: "آرایش چهره", bg_color: "#881337", text_color: "#FDF2F8", link_url: { url: "#cosmetics-catalog" } },
          { _id: "b3", title: "گلوم پاریس", latin_badge: "GLAM", filter_val: "آرایش چهره", bg_color: "#1E1B4B", text_color: "#EEF2FF", link_url: { url: "#cosmetics-catalog" } },
          { _id: "b4", title: "آئورا اسکین", latin_badge: "AURA", filter_val: "مراقبت پوست", bg_color: "#064E3B", text_color: "#ECFDF5", link_url: { url: "#cosmetics-catalog" } },
          { _id: "b5", title: "میسون دو سوا", latin_badge: "SOIE", filter_val: "عطر و بدن", bg_color: "#3F2E21", text_color: "#FEF3C7", link_url: { url: "#cosmetics-catalog" } },
          { _id: "b6", title: "درماکلین", latin_badge: "DERMA", filter_val: "مراقبت پوست", bg_color: "#0F3D2E", text_color: "#D1FAE5", link_url: { url: "#cosmetics-catalog" } },
          { _id: "b7", title: "سینره کلین", latin_badge: "CINERÉ", filter_val: "مراقبت پوست", bg_color: "#334155", text_color: "#F8FAFC", link_url: { url: "#cosmetics-catalog" } },
          { _id: "b8", title: "این‌لی پلاس", latin_badge: "INLAY+", filter_val: "آرایش چهره", bg_color: "#4C1D95", text_color: "#F5F3FF", link_url: { url: "#cosmetics-catalog" } },
        ],
      }),
      0
    ),

    // 3. Cosmetics Hero Carousel
    sectionWrapper(
      bg,
      customWidget("arka-hero", {
        demo_theme: "cosmetics-carousel",
        section_bg: bg,
        box_bg: "#EFE8E3",
        box_text: "#171416",
        accent_color: "#9F1239",
        latin_label: "ARKA BEAUTY",
        headline: "تعادل میان استایل و مراقبت اصیل پوست",
        subtitle: "مجموعه جدید سرم‌های آبرسان، رژلب‌های مخملی و عطرهای نیش",
        hero_image: { url: "cosmetics_hero_editorial_1796303326874.jpg" },
        slides: [
          {
            _id: "chs1",
            tab_label: "ARKA BEAUTY",
            title: "تعادل میان استایل و مراقبت اصیل پوست",
            subtitle: "مجموعه جدید سرم‌های آبرسان، رژلب‌های مخملی و عطرهای نیش",
            cta_text: "مشاهده محصولات آرایشی",
            cta_url: { url: "#cosmetics-catalog" },
            image: { url: "cosmetics_hero_editorial_1796303326874.jpg" },
          },
          {
            _id: "chs2",
            tab_label: "LUMIN LAB",
            title: "سرم‌های تخصصی هیالورونیک و پپتید",
            subtitle: "فرمولاسیون علمی فاقد پارابن و الکل برای درخشش طبیعی پوست",
            cta_text: "مشاهده مراقبت پوست",
            cta_url: { url: "#cosmetics-skincare" },
            image: { url: "cosmetics_skincare_dropper_1796303325499.jpg" },
          },
          {
            _id: "chs3",
            tab_label: "MAISON DE SOIE",
            title: "رایحه‌های گرم عنبر، زنبق و چوب کشمیر",
            subtitle: "ادوپرفیوم‌های ماندگار با غلظت ۲۰٪ اسانس خالص",
            cta_text: "مشاهده عطر و بدن",
            cta_url: { url: "#cosmetics-makeup" },
            image: { url: "cosmetics_perfume_amber_1796303326308.jpg" },
          },
        ],
      }),
      0
    ),

    // 4. Category Tiles (8 cols)
    sectionWrapper(
      bg,
      customWidget("arka-banners-categories", {
        section_id: "categories",
        display_mode: "category-tiles",
        section_title: "دسته‌بندی‌ها",
        section_bg: bg,
        section_text: "#171416",
        section_accent: "#9F1239",
        tile_radius: { size: 16 },
        items: [
          { _id: "ct1", title: "عطریات", filter_val: "عطر و بدن", image: { url: "cosmetics_perfume_amber_1796303326308.jpg" }, bg_color: "#FFFFFF", text_color: "#171416", link_url: { url: "#cosmetics-catalog" } },
          { _id: "ct2", title: "مراقبت آرایش", filter_val: "آرایش چهره", image: { url: "cosmetics_makeup_kit_1796303326826.jpg" }, bg_color: "#FFFFFF", text_color: "#171416", link_url: { url: "#cosmetics-catalog" } },
          { _id: "ct3", title: "مراقبت از مو", filter_val: "مراقبت پوست", image: { url: "pharmacy_hero_botanical_1796300285529.jpg" }, bg_color: "#FFFFFF", text_color: "#171416", link_url: { url: "#cosmetics-catalog" } },
          { _id: "ct4", title: "مراقبت از صورت", filter_val: "مراقبت پوست", image: { url: "cosmetics_skincare_dropper_1796303325499.jpg" }, bg_color: "#FFFFFF", text_color: "#171416", link_url: { url: "#cosmetics-catalog" } },
          { _id: "ct5", title: "دئودورانت و ضدتعریق", filter_val: "عطر و بدن", image: { url: "pharmacy_supplements_bottle_1796303328285.jpg" }, bg_color: "#FFFFFF", text_color: "#171416", link_url: { url: "#cosmetics-catalog" } },
          { _id: "ct6", title: "کرم دست و بدن", filter_val: "مراقبت پوست", image: { url: "cosmetics_hero_editorial_1796303326874.jpg" }, bg_color: "#FFFFFF", text_color: "#171416", link_url: { url: "#cosmetics-catalog" } },
          { _id: "ct7", title: "ضدآفتاب و ترمیم", filter_val: "مراقبت پوست", image: { url: "pharmacy_supplements_bottle_1796303328285.jpg" }, bg_color: "#FFFFFF", text_color: "#171416", link_url: { url: "#cosmetics-catalog" } },
          { _id: "ct8", title: "بادی اسپلش", filter_val: "عطر و بدن", image: { url: "cosmetics_perfume_amber_1796303326308.jpg" }, bg_color: "#FFFFFF", text_color: "#171416", link_url: { url: "#cosmetics-catalog" } },
        ],
      }),
      0
    ),

    // 5. Amazing Offers Shelf
    sectionWrapper(
      bg,
      customWidget("arka-woo-products", {
        section_id: "cosmetics-amazing",
        section_title: "پیشنهادات شگفت‌انگیز",
        view_all_text: "مشاهده همه ‹",
        view_all_url: { url: "#cosmetics-catalog" },
        data_source: "hybrid",
        woo_limit: 5,
        card_variant: "cosmetics-shelf",
        columns: 5,
        show_promo_endcap: "yes",
        promo_title: "پیشنهادات شگفت‌انگیز",
        promo_badge: "تا ۲۰٪ تخفیف",
        show_filters: "",
        section_bg: bg,
        text_color: "#171416",
        accent_color: "#9F1239",
        btn_bg: "#171416",
        btn_color: "#FFFFFF",
        price_color: "#171416",
        items: COSMETICS_ALL_PRODUCTS.slice(0, 5),
      }),
      0
    ),

    // 6. NATIVE 40% Full-Width Campaign Banner Container
    container(
      {
        _element_id: "cosmetics-campaign",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(16, 20, 16, 20),
      },
      [
        innerContainer(
          {
            background_background: "gradient",
            background_color: "#C85370",
            background_color_b: "#E58A9D",
            background_gradient_angle: { unit: "deg", size: 270 },
            border_radius: box(22, 22, 22, 22, "px", true),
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
                width: { unit: "%", size: 68 },
                width_mobile: { unit: "%", size: 100 },
                flex_direction: "column",
                flex_gap: gap(6),
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeHeading({
                  title: "جشنواره مراقبت پوست و زیبایی آرکا",
                  tag: "span",
                  color: "#FFF1F2",
                  size: 12,
                  weight: "700",
                }),
                nativeHeading({
                  title: "تا ۴۰٪ تخفیف روی ست‌های منتخب زیبایی",
                  tag: "h2",
                  color: "#FFFFFF",
                  size: 34,
                  sizeMobile: 24,
                  weight: "900",
                  lineHeight: 1.25,
                }),
              ]
            ),
            nativeButton({
              text: "مشاهده کالاها",
              url: "#cosmetics-catalog",
              bg: "#FFFFFF",
              color: "#9F1239",
              radius: 12,
              pad: [13, 26, 13, 26],
              size: 13,
              cssClass: "arka-inline-w",
            }),
          ]
        ),
      ]
    ),

    // 7. Skincare Shelf
    sectionWrapper(
      bg,
      customWidget("arka-woo-products", {
        section_id: "cosmetics-skincare",
        section_title: "مراقبت تخصصی پوست",
        view_all_text: "مشاهده همه ‹",
        view_all_url: { url: "#cosmetics-catalog" },
        data_source: "custom",
        card_variant: "cosmetics-shelf",
        columns: 5,
        show_promo_endcap: "",
        show_filters: "",
        section_bg: bg,
        text_color: "#171416",
        accent_color: "#9F1239",
        btn_bg: "#171416",
        btn_color: "#FFFFFF",
        price_color: "#171416",
        items: COSMETICS_ALL_PRODUCTS.filter((p) => p.brand_or_cat === "مراقبت پوست"),
      }),
      0
    ),

    // 8. NATIVE Promo Duo 2-Col Container
    container(
      {
        _element_id: "cosmetics-duo",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(16, 20, 16, 20),
        flex_direction: "row",
        flex_wrap: "wrap",
        flex_justify_content: "space-between",
        flex_gap: gap(16),
      },
      [
        promoCardDuo({
          subtitle: "کرم ضدآفتاب و ترمیم‌کننده",
          title: "سرم‌های ضدلک و آبرسان روزانه",
          btnText: "مشاهده و خرید",
          url: "#cosmetics-catalog",
          image: "cosmetics_skincare_dropper_1796303325499.jpg",
          bg: "#ECE6DE",
          textColor: "#171416",
          accentColor: "#171416",
          btnBg: "#171416",
          btnTextColor: "#FFFFFF",
        }),
        promoCardDuo({
          subtitle: "میکاپ مخملی و عطر نیش",
          title: "کالکشن رژلب، رژگونه و ادوپرفیوم",
          btnText: "انتخاب رنگ و عطر",
          url: "#cosmetics-catalog",
          image: "cosmetics_perfume_amber_1796303326308.jpg",
          bg: "#F1E8EC",
          textColor: "#171416",
          accentColor: "#9F1239",
          btnBg: "#9F1239",
          btnTextColor: "#FFFFFF",
        }),
      ]
    ),

    // 9. Makeup & Perfume Shelf
    sectionWrapper(
      bg,
      customWidget("arka-woo-products", {
        section_id: "cosmetics-makeup",
        section_title: "آرایش صورت، لب و عطرها",
        view_all_text: "مشاهده همه ‹",
        view_all_url: { url: "#cosmetics-catalog" },
        data_source: "custom",
        card_variant: "cosmetics-shelf",
        columns: 5,
        show_promo_endcap: "",
        show_filters: "",
        section_bg: bg,
        text_color: "#171416",
        accent_color: "#9F1239",
        btn_bg: "#171416",
        btn_color: "#FFFFFF",
        price_color: "#171416",
        items: COSMETICS_ALL_PRODUCTS.filter((p) => p.brand_or_cat !== "مراقبت پوست"),
      }),
      0
    ),

    // 10. Full Filterable Catalog
    sectionWrapper(
      bg,
      customWidget("arka-woo-products", {
        section_id: "cosmetics-catalog",
        section_title: "همه محصولات فروشگاه",
        data_source: "hybrid",
        woo_limit: 10,
        card_variant: "cosmetics-grid",
        columns: 5,
        show_filters: "yes",
        filter_tabs_csv: "همه,مراقبت پوست,آرایش چهره,عطر و بدن",
        section_bg: bg,
        text_color: "#171416",
        accent_color: "#171416",
        btn_bg: "#171416",
        btn_color: "#FFFFFF",
        price_color: "#171416",
        items: COSMETICS_ALL_PRODUCTS,
      }),
      0
    ),

    // 11. Cosmetics Interactive Routine Builder
    sectionWrapper(
      bg,
      customWidget("arka-interactive-tools", {
        section_id: "cosmetics-routine",
        tool_type: "cosmetics_routine",
        kicker: "مشاوره تخصصی پوست",
        title: "روتین پیشنهادی بر اساس نیاز پوست",
        subtitle: "کنترل ترشح سبوم بدون خشک شدن سد دفاعی پوست و پیشگیری از براق شدن صورت.",
        section_bg: bg,
        box_bg: "#FFFFFF",
        box_text: "#171416",
        accent_color: "#9F1239",
        routines: [
          {
            _id: "rt1",
            tab_label: "پوست چرب و منافذ باز",
            meta_tag: "کنترل چربی",
            step_items: "۱. کنترل چربی: سرم روشن‌کننده نیاسینامید ۱۰٪ (۹۵۰,۰۰۰ تومان)\n۲. آبرسانی سبک: سرم احیاکننده هیالورونیک اسید ۲٪ (۱,۲۸۰,۰۰۰ تومان)\n۳. محافظت روزانه: ضدآفتاب سبک و بی‌رنگ SPF50 (۷۵۰,۰۰۰ تومان)",
            bundle_price: 2980000,
          },
          {
            _id: "rt2",
            tab_label: "پوست خشک و دهیدراته",
            meta_tag: "قفل سرامیدی",
            step_items: "۱. لایه رطوبت عمیق: سرم احیاکننده هیالورونیک اسید ۲٪ (۱,۲۸۰,۰۰۰ تومان)\n۲. قفل سرامیدی: کرم مرطوب‌کننده پپتید بازسازی‌کننده (۱,۵۹۰,۰۰۰ تومان)\n۳. آرایش بدون پوسته: رژلب جامد مات مخملی میسون بوته (۸۴۱,۵۰۰ تومان)",
            bundle_price: 3711500,
          },
          {
            _id: "rt3",
            tab_label: "شفافیت و آرایش روزانه",
            meta_tag: "درخشش طبیعی",
            step_items: "۱. پرایمر آبرسان: سرم احیاکننده هیالورونیک اسید ۲٪ (۱,۲۸۰,۰۰۰ تومان)\n۲. رنگ چهره طبیعی: رژگونه پودری فشرده گلوم پاریس (۱,۱۲۰,۰۰۰ تومان)\n۳. امضای بویایی: ادو پرفیوم زنانه لومیر دوره (۳,۸۵۰,۰۰۰ تومان)",
            bundle_price: 6250000,
          },
        ],
      }),
      0
    ),

    // 12. NATIVE 4-Col Trust Strip
    buildTrustStripContainer({
      sectionId: "cosmetics-trust",
      rootBg: "#FFFFFF",
      cardBg: bg,
      textColor: "#171416",
      accentColor: "#9F1239",
      items: [
        { icon: "🛡", title: "امنیت کامل", subtitle: "دارای درگاه ایمن و مطمئن" },
        { icon: "✓", title: "بهترین قیمت", subtitle: "مطمئن باش که بهترین قیمت رو می‌دی" },
        { icon: "🎧", title: "پشتیبانی خوب", subtitle: "همیشه آماده پاسخگویی و کمک" },
        { icon: "🚚", title: "تحویل سریع", subtitle: "بسته‌بندی ایمن و تحویل فوری" },
      ],
    }),

    // 13. NATIVE Cosmetics Rounded-Top Dark Footer Container
    container(
      {
        _element_id: "footer",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: "#141416",
        padding: box(36, 20, 38, 20),
        margin: box(18, 0, 0, 0),
        flex_direction: "column",
        flex_gap: gap(26),
        css_classes: "arka-cos-footer-top",
      },
      [
        // Hotline bar
        innerContainer(
          {
            background_background: "classic",
            background_color: "rgba(255,255,255,0.06)",
            border_border: "solid",
            border_width: box(1, 1, 1, 1, "px", true),
            border_color: "rgba(255,255,255,0.12)",
            border_radius: box(14, 14, 14, 14, "px", true),
            padding: box(14, 20, 14, 20),
            flex_direction: "row",
            flex_wrap: "wrap",
            flex_justify_content: "space-between",
            flex_align_items: "center",
            flex_gap: gap(12),
          },
          [
            nativeText({
              html: `<p style="margin:0;">ما از ساعت ۹:۰۰ تا ۱۷:۰۰ پاسخگوی شما هستیم.</p>`,
              color: "#D4D4D8",
              size: 12,
            }),
            nativeHeading({
              title: "📞 ۰۲۱-۴۴۲۲۶۱۰۲",
              tag: "span",
              color: "#FFFFFF",
              size: 13,
              weight: "800",
              url: "tel:02144226102",
              cssClass: "arka-inline-w",
            }),
          ]
        ),
        // Footer Columns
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
                width: { unit: "%", size: 38 },
                width_tablet: { unit: "%", size: 100 },
                width_mobile: { unit: "%", size: 100 },
                flex_direction: "column",
                flex_gap: gap(10),
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeHeading({
                  title: "آرکا",
                  tag: "h3",
                  color: "#FFFFFF",
                  fontFamily: "Amiri",
                  size: 32,
                  weight: "900",
                }),
                nativeText({
                  html: `<p style="margin:0;line-height:1.85;">تهران، بلوار میرداماد، مرکز خرید آرکا، طبقه ۲، واحد ۴۰۸ · فروشگاه تخصصی لوازم آرایشی و مراقبت پوست</p>`,
                  color: "#A1A1AA",
                  size: 12,
                }),
                nativeText({
                  html: `<div style="display:flex;gap:8px;"><span style="width:32px;height:32px;border-radius:8px;background:rgba(255,255,255,0.1);color:#fff;display:inline-flex;align-items:center;justify-content:center;">📷</span><span style="width:32px;height:32px;border-radius:8px;background:rgba(255,255,255,0.1);color:#fff;display:inline-flex;align-items:center;justify-content:center;">✈</span></div>`,
                  color: "#FFFFFF",
                  size: 14,
                }),
              ]
            ),
            innerContainer(
              {
                width: { unit: "%", size: 18 },
                width_tablet: { unit: "%", size: 46 },
                width_mobile: { unit: "%", size: 100 },
                flex_direction: "column",
                flex_gap: gap(8),
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeHeading({ title: "دسترسی سریع", tag: "h4", color: "#FFFFFF", size: 13, weight: "800" }),
                nativeText({
                  html: `<ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;"><li><a href="#cosmetics-amazing">پیشنهادهای شگفت‌انگیز</a></li><li><a href="#cosmetics-skincare">مراقبت پوست</a></li><li><a href="#cosmetics-routine">روتین‌های پیشنهادی</a></li></ul>`,
                  color: "#A1A1AA",
                  size: 12,
                }),
              ]
            ),
            innerContainer(
              {
                width: { unit: "%", size: 18 },
                width_tablet: { unit: "%", size: 46 },
                width_mobile: { unit: "%", size: 100 },
                flex_direction: "column",
                flex_gap: gap(8),
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeHeading({ title: "محبوب‌ها", tag: "h4", color: "#FFFFFF", size: 13, weight: "800" }),
                nativeText({
                  html: `<ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;"><li><a href="#cosmetics-catalog">رژلب مخملی میسون</a></li><li><a href="#cosmetics-catalog">سرم هیالورونیک لومین</a></li><li><a href="#cosmetics-catalog">ادو پرفیوم لومیر دوره</a></li></ul>`,
                  color: "#A1A1AA",
                  size: 12,
                }),
              ]
            ),
            innerContainer(
              {
                width: { unit: "%", size: 14 },
                width_tablet: { unit: "%", size: 46 },
                width_mobile: { unit: "%", size: 100 },
                flex_align_items: "flex-end",
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeText({
                  html: `<div style="width:96px;height:96px;border-radius:14px;background:#fff;color:#171416;padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;"><span style="font-size:22px;color:#1d4ed8;margin-bottom:4px;">🛡</span><span style="font-size:10px;font-weight:900;line-height:1.3;">نماد اعتماد فروشگاه آرکا</span></div>`,
                  color: "#171416",
                  size: 11,
                }),
              ]
            ),
          ]
        ),
        // Copyright row
        innerContainer(
          {
            border_border: "solid",
            border_width: box(1, 0, 0, 0),
            border_color: "rgba(255,255,255,0.1)",
            padding: box(18, 0, 0, 0),
            flex_direction: "row",
            flex_wrap: "wrap",
            flex_justify_content: "space-between",
            flex_gap: gap(12),
          },
          [
            nativeText({
              html: `<p style="margin:0;">تمامی حقوق برای فروشگاه اینترنتی آرکا محفوظ است.</p>`,
              color: "#71717A",
              size: 11,
            }),
            nativeText({
              html: `<p style="margin:0;">ضمانت اصالت و سلامت کالا</p>`,
              color: "#71717A",
              size: 11,
            }),
          ]
        ),
      ]
    ),
  ];

  return serializeTemplate("فروشگاه لوازم آرایشی آرکا", nodes);
}

export function buildDigitalTemplate(): string {
  const bg = "#F5F7FA";
  const magArticles = [
    {
      cat: "راهنمای خرید کالای دیجیتال",
      title: "تفاوت پورت USB4 و تایپ‌سی معمولی در لپ‌تاپ‌ها چیست؟",
      time: "۶ دقیقه مطالعه",
      date: "۱۱ آذر ۱۴۰۵",
      img: "digital_light_laptop_1796301877367.jpg",
    },
    {
      cat: "راهنمای تخصصی حافظه",
      title: "شاخص TBW چیست و چطور عمر واقعی حافظه SSD را بسنجیم؟",
      time: "۹ دقیقه مطالعه",
      date: "۹ آذر ۱۴۰۵",
      img: "digital_light_phone_hero_1796301878615.jpg",
    },
    {
      cat: "صدا و موسیقی",
      title: "هنگام خرید هدفون حذف نویز (ANC) به چه اعدادی دقت کنیم؟",
      time: "۵ دقیقه مطالعه",
      date: "۶ آذر ۱۴۰۵",
      img: "digital_light_headphones_1796301877442.jpg",
    },
    {
      cat: "فناوری پوشیدنی",
      title: "بررسی دقت حسگرهای ساعت هوشمند تیتانیومی در ورزش و خواب",
      time: "۷ دقیقه مطالعه",
      date: "۲ آذر ۱۴۰۵",
      img: "digital_light_watch_1796301878540.jpg",
    },
  ];

  const trioCards = [
    {
      sub: "سیستم‌های RTX و نمایشگر ۱۴۴Hz",
      title: "لپ‌تاپ برای گیمرها",
      c1: "#B45309",
      c2: "#EA580C",
      img: "digital_light_laptop_1796301877367.jpg",
    },
    {
      sub: "پردازنده‌های سری H و رم بالا",
      title: "لپ‌تاپ برای مهندسی",
      c1: "#1D4ED8",
      c2: "#0891B2",
      img: "digital_light_laptop_1796301877367.jpg",
    },
    {
      sub: "سبک، کم‌مصرف با کیبورد نامپد",
      title: "لپ‌تاپ برای حسابدارها",
      c1: "#0F766E",
      c2: "#059669",
      img: "digital_light_watch_1796301878540.jpg",
    },
  ];

  const nodes: ElementorNode[] = [
    // 1. Header
    sectionWrapper(
      "#FFFFFF",
      customWidget("arka-header", {
        demo_theme: "digital",
        show_promo: "yes",
        promo_text: "دریافت اعتبار اقساطی",
        promo_cta_url: { url: "#digital-installments" },
        promo_bg: "#0A34A8",
        promo_color: "#FFFFFF",
        logo_text: "آرکا مال",
        logo_sub: "فروشگاه کالای دیجیتال",
        show_search: "yes",
        search_placeholder: "جستجوی گوشی، لپ‌تاپ، هدفون یا ساعت هوشمند...",
        show_account: "yes",
        account_text: "ورود / ثبت‌نام",
        account_url: { url: "#footer" },
        show_cart: "yes",
        cta_text: "سبد خرید",
        cat_btn_text: "دسته‌بندی کالاها",
        subnav_note: "تلفن فروش: ۰۲۱-۴۵۶۳۹",
        header_bg: "#FFFFFF",
        header_text: "#0F172A",
        accent_color: "#1653E0",
        cta_bg: "#1653E0",
        cta_color: "#FFFFFF",
        menu_items: [
          { _id: "dm1", label: "گوشی موبایل", url: { url: "#digital-audio-phones" } },
          { _id: "dm2", label: "لپ‌تاپ", url: { url: "#digital-laptops" } },
          { _id: "dm3", label: "هدفون و صدا", url: { url: "#digital-audio-phones" } },
          { _id: "dm4", label: "خرید اقساطی", url: { url: "#digital-installments" } },
          { _id: "dm5", label: "مجله فناوری", url: { url: "#digital-magazine" } },
        ],
      }),
      0
    ),

    // 2. Digital Carousel Hero
    sectionWrapper(
      bg,
      customWidget("arka-hero", {
        demo_theme: "digital-carousel",
        section_bg: bg,
        box_bg: "#1653E0",
        box_text: "#FFFFFF",
        accent_color: "#1653E0",
        slides: [
          {
            _id: "dhs1",
            tab_label: "خرید اقساطی بدون ضامن · ویژه مشتریان آرکا",
            title: "قیمت‌ها تقسیم بر ۴ شد",
            subtitle: "تا ۵۰ میلیون تومان اعتبار اقساطی برای خرید لپ‌تاپ، موبایل و گجت",
            cta_text: "محاسبه قسط و خرید",
            cta_url: { url: "#digital-installments" },
            image: { url: "digital_light_laptop_1796301877367.jpg" },
          },
          {
            _id: "dhs2",
            tab_label: "رجیستری قانونی همتا · گارانتی ۱۸ ماهه",
            title: "پرچم‌داران موبایل با ارسال اکسپرس",
            subtitle: "تضمین اصالت کالا و تحویل ۳ ساعته در تهران همراه با فاکتور رسمی",
            cta_text: "مشاهده گوشی‌های موجود",
            cta_url: { url: "#digital-catalog" },
            image: { url: "digital_light_phone_hero_1796301878615.jpg" },
          },
          {
            _id: "dhs3",
            tab_label: "صدای استودیویی بدون نویز",
            title: "نسل جدید هدفون‌های ANC و ساعت هوشمند",
            subtitle: "کیفیت صدای Hi-Res با شارژدهی طولانی و تخفیف ویژه جشنواره",
            cta_text: "مشاهده گجت‌های صوتی",
            cta_url: { url: "#digital-audio-phones" },
            image: { url: "digital_light_headphones_1796301877442.jpg" },
          },
        ],
      }),
      0
    ),

    // 3. Hot Deals Shelf
    sectionWrapper(
      bg,
      customWidget("arka-woo-products", {
        section_id: "digital-hot",
        section_title: "پیشنهادهای شگفت‌انگیز فناوری",
        view_all_text: "مشاهده همه ‹",
        view_all_url: { url: "#digital-catalog" },
        data_source: "custom",
        card_variant: "digital-shelf",
        columns: 5,
        show_promo_endcap: "yes",
        promo_title: "تخفیف‌های داغ آی‌تی",
        promo_badge: "کاهش قیمت واقعی",
        show_filters: "",
        section_bg: bg,
        text_color: "#0C1F4A",
        accent_color: "#1653E0",
        btn_bg: "#1653E0",
        btn_color: "#FFFFFF",
        price_color: "#0F172A",
        items: DIGITAL_ALL_PRODUCTS.slice(0, 5),
      }),
      0
    ),

    // 4. Category Tiles (8 cols)
    sectionWrapper(
      bg,
      customWidget("arka-banners-categories", {
        section_id: "categories",
        display_mode: "category-tiles",
        section_title: "دسته‌بندی‌های تخصصی دیجیتال",
        section_bg: bg,
        section_text: "#0C1F4A",
        section_accent: "#1653E0",
        tile_radius: { size: 16 },
        items: [
          { _id: "dc1", title: "لپ‌تاپ", filter_val: "لپ‌تاپ و تبلت", image: { url: "digital_light_laptop_1796301877367.jpg" }, bg_color: "#FFFFFF", text_color: "#0F172A", link_url: { url: "#digital-catalog" } },
          { _id: "dc2", title: "موبایل", filter_val: "موبایل", image: { url: "digital_light_phone_hero_1796301878615.jpg" }, bg_color: "#FFFFFF", text_color: "#0F172A", link_url: { url: "#digital-catalog" } },
          { _id: "dc3", title: "مانیتور", filter_val: "لپ‌تاپ و تبلت", image: { url: "digital_light_laptop_1796301877367.jpg" }, bg_color: "#FFFFFF", text_color: "#0F172A", link_url: { url: "#digital-catalog" } },
          { _id: "dc4", title: "تبلت", filter_val: "لپ‌تاپ و تبلت", image: { url: "digital_light_phone_hero_1796301878615.jpg" }, bg_color: "#FFFFFF", text_color: "#0F172A", link_url: { url: "#digital-catalog" } },
          { _id: "dc5", title: "هدفون و صدا", filter_val: "هدفون و صدا", image: { url: "digital_light_headphones_1796301877442.jpg" }, bg_color: "#FFFFFF", text_color: "#0F172A", link_url: { url: "#digital-catalog" } },
          { _id: "dc6", title: "ساعت هوشمند", filter_val: "ساعت و جانبی", image: { url: "digital_light_watch_1796301878540.jpg" }, bg_color: "#FFFFFF", text_color: "#0F172A", link_url: { url: "#digital-catalog" } },
          { _id: "dc7", title: "لوازم جانبی", filter_val: "ساعت و جانبی", image: { url: "digital_light_watch_1796301878540.jpg" }, bg_color: "#FFFFFF", text_color: "#0F172A", link_url: { url: "#digital-catalog" } },
          { _id: "dc8", title: "هدست گیمینگ", filter_val: "هدفون و صدا", image: { url: "digital_light_headphones_1796301877442.jpg" }, bg_color: "#FFFFFF", text_color: "#0F172A", link_url: { url: "#digital-catalog" } },
        ],
      }),
      0
    ),

    // 5. Audio & Phones Shelf
    sectionWrapper(
      bg,
      customWidget("arka-woo-products", {
        section_id: "digital-audio-phones",
        section_title: "گوشی و صوتی‌های آرکا",
        view_all_text: "مشاهده همه ‹",
        view_all_url: { url: "#digital-catalog" },
        data_source: "custom",
        card_variant: "digital-shelf",
        columns: 5,
        show_promo_endcap: "",
        show_filters: "",
        section_bg: bg,
        text_color: "#0C1F4A",
        accent_color: "#1653E0",
        btn_bg: "#1653E0",
        btn_color: "#FFFFFF",
        price_color: "#0F172A",
        items: [
          DIGITAL_ALL_PRODUCTS[0],
          DIGITAL_ALL_PRODUCTS[2],
          DIGITAL_ALL_PRODUCTS[3],
          DIGITAL_ALL_PRODUCTS[5],
          DIGITAL_ALL_PRODUCTS[6],
        ],
      }),
      0
    ),

    // 6. NATIVE Promo Duo 2-Col Container
    container(
      {
        _element_id: "digital-duo",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(16, 20, 16, 20),
        flex_direction: "row",
        flex_wrap: "wrap",
        flex_justify_content: "space-between",
        flex_gap: gap(16),
      },
      [
        promoCardDuo({
          subtitle: "تجهیزات صدا و استودیو",
          title: "جدیدترین هدفون‌های ANC و Hi-Res",
          btnText: "خرید هدفون",
          url: "#digital-catalog",
          image: "digital_light_headphones_1796301877442.jpg",
          bg: "#0C1F4A",
          textColor: "#FFFFFF",
          accentColor: "#93C5FD",
          btnBg: "#1653E0",
          btnTextColor: "#FFFFFF",
        }),
        promoCardDuo({
          subtitle: "پرچم‌داران رجیسترشده",
          title: "خرید موبایل و تبلت با فاکتور رسمی",
          btnText: "مشاهده موبایل‌ها",
          url: "#digital-catalog",
          image: "digital_light_phone_hero_1796301878615.jpg",
          bg: "#FFFFFF",
          textColor: "#0F172A",
          accentColor: "#0C1F4A",
          btnBg: "#0C1F4A",
          btnTextColor: "#FFFFFF",
        }),
      ]
    ),

    // 7. Laptops 4-Spec Cards
    sectionWrapper(
      bg,
      customWidget("arka-woo-products", {
        section_id: "digital-laptops",
        section_title: "لپ‌تاپ‌ها و تبلت‌های حرفه‌ای",
        view_all_text: "مشاهده همه ‹",
        view_all_url: { url: "#digital-catalog" },
        data_source: "custom",
        card_variant: "digital-laptop",
        columns: 4,
        show_filters: "",
        section_bg: bg,
        text_color: "#0C1F4A",
        accent_color: "#1653E0",
        btn_bg: "#1653E0",
        btn_color: "#FFFFFF",
        price_color: "#0F172A",
        items: DIGITAL_ALL_PRODUCTS.filter((p) => p.brand_or_cat === "لپ‌تاپ و تبلت"),
      }),
      0
    ),

    // 8. NATIVE Promo Trio 3-Col Gradient Container
    container(
      {
        _element_id: "digital-trio",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(16, 20, 16, 20),
        flex_direction: "row",
        flex_wrap: "wrap",
        flex_justify_content: "space-between",
        flex_gap: gap(16),
      },
      trioCards.map((tc) =>
        innerContainer(
          {
            width: { unit: "%", size: 32 },
            width_tablet: { unit: "%", size: 48.5 },
            width_mobile: { unit: "%", size: 100 },
            background_background: "gradient",
            background_color: tc.c1,
            background_color_b: tc.c2,
            background_gradient_angle: { unit: "deg", size: 270 },
            border_radius: box(18, 18, 18, 18, "px", true),
            padding: box(22, 22, 22, 22, "px", true),
            flex_direction: "row",
            flex_align_items: "center",
            flex_justify_content: "space-between",
            flex_gap: gap(12),
          },
          [
            innerContainer(
              {
                width: { unit: "%", size: 58 },
                flex_direction: "column",
                flex_gap: gap(8),
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeHeading({
                  title: tc.sub,
                  tag: "span",
                  color: "#FEF3C7",
                  size: 11,
                  weight: "700",
                }),
                nativeHeading({
                  title: tc.title,
                  tag: "h3",
                  color: "#FFFFFF",
                  size: 17,
                  weight: "900",
                }),
                nativeButton({
                  text: "مشاهده مدل‌ها ‹",
                  url: "#digital-catalog",
                  bg: "#FFFFFF",
                  color: "#0F172A",
                  radius: 99,
                  pad: [7, 14, 7, 14],
                  size: 11,
                }),
              ]
            ),
            innerContainer(
              {
                width: { unit: "%", size: 38 },
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeImage({
                  filename: tc.img,
                  heightPx: 96,
                  radius: 12,
                }),
              ]
            ),
          ]
        )
      )
    ),

    // 9. Full Filterable Catalog
    sectionWrapper(
      bg,
      customWidget("arka-woo-products", {
        section_id: "digital-catalog",
        section_title: "تخفیف‌های داغ و کاتالوگ کامل آرکا مال",
        data_source: "hybrid",
        woo_limit: 10,
        card_variant: "digital-grid",
        columns: 5,
        show_filters: "yes",
        filter_tabs_csv: "همه محصولات,موبایل,لپ‌تاپ و تبلت,هدفون و صدا,ساعت و جانبی",
        section_bg: bg,
        text_color: "#0C1F4A",
        accent_color: "#1653E0",
        btn_bg: "#1653E0",
        btn_color: "#FFFFFF",
        price_color: "#0F172A",
        items: DIGITAL_ALL_PRODUCTS,
      }),
      0
    ),

    // 10. NATIVE ARKA LOQ Split Banner Container
    container(
      {
        _element_id: "digital-loq",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(16, 20, 16, 20),
      },
      [
        innerContainer(
          {
            background_background: "gradient",
            background_color: "#0E131D",
            background_color_b: "#1E293B",
            background_gradient_angle: { unit: "deg", size: 270 },
            border_radius: box(18, 18, 18, 18, "px", true),
            padding: box(0, 0, 0, 0, "px", true),
            flex_direction: "row",
            flex_wrap: "wrap",
            flex_align_items: "center",
            extra: {},
          },
          [
            innerContainer(
              {
                width: { unit: "%", size: 54 },
                width_mobile: { unit: "%", size: 100 },
                padding: box(36, 40, 36, 40),
                flex_direction: "column",
                flex_gap: gap(8),
              },
              [
                nativeHeading({
                  title: "سری لپ‌تاپ گیمینگ و رندرینگ نسل جدید",
                  tag: "span",
                  color: "#CBD5E1",
                  size: 13,
                  weight: "700",
                }),
                nativeHeading({
                  title: "ARKA LOQ",
                  tag: "h2",
                  color: "#FFFFFF",
                  fontFamily: "JetBrains Mono",
                  size: 46,
                  sizeMobile: 28,
                  weight: "900",
                }),
                nativeText({
                  html: `<p style="margin:0;opacity:0.78;">مجهز به پردازنده‌های نسل ۱۳ و کارت گرافیک RTX 4060</p>`,
                  color: "#E2E8F0",
                  size: 12,
                }),
                nativeButton({
                  text: "مشاهده سری LOQ",
                  url: "#digital-laptops",
                  bg: "#FFFFFF",
                  color: "#0E131D",
                  radius: 10,
                  pad: [10, 20, 10, 20],
                  size: 12,
                }),
              ]
            ),
            innerContainer(
              {
                width: { unit: "%", size: 46 },
                width_mobile: { unit: "%", size: 100 },
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeImage({
                  filename: "digital_hero_flagship_1796300285694.jpg",
                  heightPx: 235,
                  radius: 0,
                }),
              ]
            ),
          ]
        ),
      ]
    ),

    // 11. Installments Calculator
    sectionWrapper(
      bg,
      customWidget("arka-interactive-tools", {
        section_id: "digital-installments",
        tool_type: "digital_installments",
        kicker: "خرید آسان و شفاف",
        title: "محاسبه‌گر خرید اقساطی آرکا مال",
        subtitle: "مبلغ کالا، درصد پیش‌پرداخت و تعداد اقساط را انتخاب کنید تا قسط ماهانه به صورت لحظه‌ای محاسبه شود.",
        digital_default_price: 68500000,
        section_bg: bg,
        box_bg: "#FFFFFF",
        box_text: "#0C1F4A",
        accent_color: "#1653E0",
      }),
      0
    ),

    // 12. NATIVE 4-Col Digital Magazine Container
    container(
      {
        _element_id: "digital-magazine",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: bg,
        padding: box(24, 20, 24, 20),
        flex_direction: "column",
        flex_gap: gap(16),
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
              title: "مجله تخصصی و راهنمای خرید",
              tag: "h2",
              color: "#0C1F4A",
              size: 18,
              weight: "900",
            }),
            nativeHeading({
              title: "آرشیو مقالات ‹",
              tag: "span",
              color: "#1653E0",
              size: 12,
              weight: "800",
              url: "#digital-magazine",
              cssClass: "arka-inline-w",
            }),
          ]
        ),
        innerContainer(
          {
            flex_direction: "row",
            flex_wrap: "wrap",
            flex_justify_content: "space-between",
            flex_gap: gap(14),
            padding: box(0, 0, 0, 0, "px", true),
          },
          magArticles.map((art) =>
            innerContainer(
              {
                width: { unit: "%", size: 23.6 },
                width_tablet: { unit: "%", size: 48.5 },
                width_mobile: { unit: "%", size: 100 },
                background_background: "classic",
                background_color: "#FFFFFF",
                border_border: "solid",
                border_width: box(1, 1, 1, 1, "px", true),
                border_color: "#e2e8f0",
                border_radius: box(14, 14, 14, 14, "px", true),
                padding: box(0, 0, 0, 0, "px", true),
                flex_direction: "column",
                flex_justify_content: "space-between",
                css_classes: "arka-card-hover",
              },
              [
                nativeImage({
                  filename: art.img,
                  heightPx: 165,
                  radius: 0,
                }),
                innerContainer(
                  {
                    padding: box(16, 16, 16, 16, "px", true),
                    flex_direction: "column",
                    flex_gap: gap(10),
                  },
                  [
                    nativeHeading({
                      title: art.cat,
                      tag: "span",
                      color: "#1653E0",
                      bg: "#EFF6FF",
                      size: 10,
                      weight: "800",
                      radius: 6,
                      pad: [3, 8, 3, 8],
                      cssClass: "arka-inline-w",
                    }),
                    nativeHeading({
                      title: art.title,
                      tag: "h3",
                      color: "#0F172A",
                      size: 13,
                      weight: "800",
                      lineHeight: 1.7,
                    }),
                    innerContainer(
                      {
                        border_border: "solid",
                        border_width: box(1, 0, 0, 0),
                        border_color: "#f1f5f9",
                        padding: box(8, 0, 0, 0),
                        flex_direction: "row",
                        flex_justify_content: "space-between",
                      },
                      [
                        nativeText({ html: `<p style="margin:0;">${art.time}</p>`, color: "#94A3B8", size: 10 }),
                        nativeText({ html: `<p style="margin:0;">${art.date}</p>`, color: "#94A3B8", size: 10 }),
                      ]
                    ),
                  ]
                ),
              ]
            )
          )
        ),
      ]
    ),

    // 13. SEO Expandable Box
    sectionWrapper(
      bg,
      customWidget("arka-showcase-sections", {
        section_id: "digital-seo",
        section_mode: "seo-expandable",
        title: "خرید مطمئن موبایل و لپ‌تاپ با گارانتی ۱۸ ماهه و اقساط شفاف در آرکا مال",
        subtitle: "فروشگاه تخصصی کالای دیجیتال آرکا مال با تمرکز بر تضمین اصالت فیزیکی کالا، رجیستری قانونی همتا در لحظه خرید، مقایسه فنی مشخصات سخت‌افزاری و مشاوره تخصصی مهندسی برای گیمرها، برنامه‌نویسان و مدیران سازمان‌ها فعالیت می‌کند. تمامی گوشی‌های موبایل، لپ‌تاپ‌ها و گجت‌های صوتی همراه با فاکتور رسمی و بسته بیمه ارسال به سراسر کشور عرضه می‌شوند.",
        section_bg: bg,
        text_color: "#0F172A",
        accent_main: "#1653E0",
      }),
      0
    ),

    // 14. NATIVE 5-Col Trust Strip
    buildTrustStripContainer({
      sectionId: "digital-trust",
      rootBg: "#FFFFFF",
      cardBg: "#F8FAFC",
      textColor: "#0F172A",
      accentColor: "#1653E0",
      items: [
        { icon: "✓", title: "گارانتی اصالت ۱۰۰٪", subtitle: "ضمانت رجیستری و هولوگرام" },
        { icon: "🚚", title: "ارسال اکسپرس", subtitle: "تحویل ۳ ساعته در تهران" },
        { icon: "🎧", title: "مشاوره تخصصی", subtitle: "پاسخگویی کارشناسان سخت‌افزار" },
        { icon: "💳", title: "خرید اقساطی آسان", subtitle: "تقسیط تا ۱۸ ماه بدون ضامن" },
        { icon: "🛡", title: "بسته‌بندی ایمن", subtitle: "بیمه حوادث تا درب منزل" },
      ],
    }),

    // 15. NATIVE Digital Navy Footer Container
    container(
      {
        _element_id: "footer",
        content_width: "boxed",
        boxed_width: { unit: "px", size: 1360 },
        background_background: "classic",
        background_color: "#0C1F4A",
        padding: box(42, 20, 32, 20),
        flex_direction: "column",
        flex_gap: gap(26),
      },
      [
        innerContainer(
          {
            flex_direction: "row",
            flex_wrap: "wrap",
            flex_justify_content: "space-between",
            flex_gap: gap(22),
            padding: box(0, 0, 0, 0, "px", true),
          },
          [
            innerContainer(
              {
                width: { unit: "%", size: 34 },
                width_tablet: { unit: "%", size: 100 },
                width_mobile: { unit: "%", size: 100 },
                flex_direction: "column",
                flex_gap: gap(10),
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeText({
                  html: `<div style="display:flex;align-items:center;gap:10px;"><span style="width:36px;height:36px;border-radius:10px;background:#1653E0;color:#fff;font-weight:900;font-size:14px;display:inline-flex;align-items:center;justify-content:center;">IT</span><div><strong style="font-size:16px;color:#fff;display:block;">آرکا مال</strong><span style="font-size:11px;color:#bfdbfe;">خرید آنلاین کالای دیجیتال</span></div></div>`,
                  color: "#FFFFFF",
                  size: 13,
                }),
                innerContainer(
                  {
                    background_background: "classic",
                    background_color: "rgba(255,255,255,0.1)",
                    border_border: "solid",
                    border_width: box(1, 1, 1, 1, "px", true),
                    border_color: "rgba(255,255,255,0.16)",
                    border_radius: box(12, 12, 12, 12, "px", true),
                    padding: box(14, 14, 14, 14, "px", true),
                    flex_direction: "row",
                    flex_justify_content: "space-between",
                    flex_align_items: "center",
                    flex_gap: gap(10),
                  },
                  [
                    nativeText({
                      html: `<p style="margin:0;"><strong style="color:#fff;display:block;">تماس با پشتیبانی</strong><span style="font-size:11px;color:#bfdbfe;">شنبه تا پنج‌شنبه ۱۰ تا ۲۱</span></p>`,
                      color: "#E2E8F0",
                      size: 12,
                    }),
                    nativeHeading({
                      title: "۰۲۱-۴۵۶۳۹",
                      tag: "span",
                      color: "#0C1F4A",
                      bg: "#FFFFFF",
                      size: 12,
                      weight: "900",
                      radius: 8,
                      pad: [6, 12, 6, 12],
                      cssClass: "arka-inline-w",
                    }),
                  ]
                ),
                nativeText({
                  html: `<div style="border-radius:12px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.16);padding:10px 14px;display:flex;justify-content:space-between;"><span>همراه ما باشید: @arka.digital</span><span>📷</span></div>`,
                  color: "#E2E8F0",
                  size: 12,
                }),
              ]
            ),
            innerContainer(
              {
                width: { unit: "%", size: 15 },
                width_tablet: { unit: "%", size: 46 },
                width_mobile: { unit: "%", size: 100 },
                flex_direction: "column",
                flex_gap: gap(8),
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeHeading({ title: "لیست محصولات", tag: "h4", color: "#FFFFFF", size: 13, weight: "800" }),
                nativeText({
                  html: `<ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;"><li><a href="#digital-catalog">گوشی موبایل</a></li><li><a href="#digital-laptops">لپ‌تاپ و اولترابوک</a></li><li><a href="#digital-audio-phones">هدفون و صدا</a></li><li><a href="#digital-catalog">ساعت هوشمند</a></li></ul>`,
                  color: "#CBD5E1",
                  size: 12,
                }),
              ]
            ),
            innerContainer(
              {
                width: { unit: "%", size: 15 },
                width_tablet: { unit: "%", size: 46 },
                width_mobile: { unit: "%", size: 100 },
                flex_direction: "column",
                flex_gap: gap(8),
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeHeading({ title: "دسترسی سریع", tag: "h4", color: "#FFFFFF", size: 13, weight: "800" }),
                nativeText({
                  html: `<ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;"><li><a href="#digital-hot">تخفیف‌های داغ</a></li><li><a href="#digital-installments">محاسبه‌گر اقساط</a></li><li><a href="#digital-magazine">مجله فناوری</a></li></ul>`,
                  color: "#CBD5E1",
                  size: 12,
                }),
              ]
            ),
            innerContainer(
              {
                width: { unit: "%", size: 15 },
                width_tablet: { unit: "%", size: 46 },
                width_mobile: { unit: "%", size: 100 },
                flex_direction: "column",
                flex_gap: gap(8),
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeHeading({ title: "خدمات آرکا مال", tag: "h4", color: "#FFFFFF", size: 13, weight: "800" }),
                nativeText({
                  html: `<ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;"><li><a href="#footer">فروش سازمانی B2B</a></li><li><a href="#digital-seo">رجیستری قانونی همتا</a></li><li><a href="#digital-trust">ضمانت ۱۸ ماهه شرکتی</a></li></ul>`,
                  color: "#CBD5E1",
                  size: 12,
                }),
              ]
            ),
            innerContainer(
              {
                width: { unit: "%", size: 12 },
                width_tablet: { unit: "%", size: 46 },
                width_mobile: { unit: "%", size: 100 },
                flex_align_items: "flex-end",
                padding: box(0, 0, 0, 0, "px", true),
              },
              [
                nativeText({
                  html: `<div style="width:96px;height:96px;border-radius:14px;background:#fff;color:#0C1F4A;padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;"><span style="font-size:22px;color:#1653E0;margin-bottom:4px;">🛡</span><span style="font-size:10px;font-weight:900;line-height:1.3;">نماد اعتماد دیجیتال آرکا</span></div>`,
                  color: "#0C1F4A",
                  size: 11,
                }),
              ]
            ),
          ]
        ),
        innerContainer(
          {
            border_border: "solid",
            border_width: box(1, 0, 0, 0),
            border_color: "rgba(255,255,255,0.15)",
            padding: box(18, 0, 0, 0),
            flex_direction: "row",
            flex_wrap: "wrap",
            flex_justify_content: "space-between",
            flex_gap: gap(12),
          },
          [
            nativeText({
              html: `<p style="margin:0;">تمامی حقوق مادی و معنوی متعلق به فروشگاه اینترنتی آرکا مال است.</p>`,
              color: "#94A3B8",
              size: 11,
            }),
            nativeText({
              html: `<p style="margin:0;">تهران، بلوار میرداماد، مجتمع فناوری پایتخت آرکا، واحد ۱۲</p>`,
              color: "#94A3B8",
              size: 11,
            }),
          ]
        ),
      ]
    ),
  ];

  return serializeTemplate("فروشگاه کالای دیجیتال آرکا مال", nodes);
}
