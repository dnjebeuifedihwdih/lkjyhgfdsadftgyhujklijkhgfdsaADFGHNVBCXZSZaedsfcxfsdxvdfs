export interface ElementorNode {
  id: string;
  elType: "container" | "widget";
  isInner: boolean;
  widgetType?: string;
  settings: Record<string, unknown>;
  elements: ElementorNode[];
}

let _uid = 0xa100001;
export function uid(): string {
  return (_uid++).toString(16);
}

export function box(
  top: number | string,
  right: number | string,
  bottom: number | string,
  left: number | string,
  unit = "px",
  isLinked = false
) {
  return {
    unit,
    top: String(top),
    right: String(right),
    bottom: String(bottom),
    left: String(left),
    isLinked,
  };
}

export function gap(size: number, unit = "px") {
  return {
    unit,
    size,
    column: String(size),
    row: String(size),
    isLinked: true,
  };
}

export function container(
  settings: Record<string, unknown>,
  elements: ElementorNode[]
): ElementorNode {
  return {
    id: uid(),
    elType: "container",
    isInner: false,
    settings,
    elements,
  };
}

export function innerContainer(
  settings: Record<string, unknown>,
  elements: ElementorNode[]
): ElementorNode {
  return {
    id: uid(),
    elType: "container",
    isInner: true,
    settings,
    elements,
  };
}

export function sectionWrapper(
  bg: string,
  child: ElementorNode,
  padY = 8,
  extraSettings: Record<string, unknown> = {}
): ElementorNode {
  return container(
    {
      content_width: "full",
      background_background: bg && bg !== "transparent" ? "classic" : "",
      ...(bg && bg !== "transparent" ? { background_color: bg } : {}),
      padding: box(padY, 0, padY, 0),
      ...extraSettings,
    },
    [child]
  );
}

export function customWidget(
  widgetType: string,
  settings: Record<string, unknown>,
  cssClass = ""
): ElementorNode {
  return {
    id: uid(),
    elType: "widget",
    isInner: false,
    widgetType,
    settings: cssClass ? { ...settings, _css_classes: cssClass } : settings,
    elements: [],
  };
}

export function nativeHeading(opts: {
  title: string;
  tag?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  align?: "right" | "center" | "left";
  color?: string;
  fontFamily?: string;
  size?: number;
  sizeMobile?: number;
  weight?: string;
  fontStyle?: string;
  lineHeight?: number;
  bg?: string;
  borderColor?: string;
  borderWidth?: number;
  radius?: number;
  pad?: [number, number, number, number];
  margin?: [number, number, number, number];
  url?: string;
  cssClass?: string;
  extra?: Record<string, unknown>;
}): ElementorNode {
  const s: Record<string, unknown> = {
    title: opts.title,
    header_size: opts.tag || "h2",
    align: opts.align || "right",
    typography_typography: "custom",
    typography_font_family: opts.fontFamily || "Vazirmatn",
    typography_font_weight: opts.weight || "800",
  };
  if (opts.url) s.link = { url: opts.url, is_external: "", nofollow: "" };
  if (opts.color) s.title_color = opts.color;
  if (opts.size) s.typography_font_size = { unit: "px", size: opts.size };
  if (opts.sizeMobile) s.typography_font_size_mobile = { unit: "px", size: opts.sizeMobile };
  if (opts.fontStyle) s.typography_font_style = opts.fontStyle;
  if (opts.lineHeight) s.typography_line_height = { unit: "em", size: opts.lineHeight };
  if (opts.bg) {
    s._background_background = "classic";
    s._background_color = opts.bg;
  }
  if (opts.borderColor) {
    s._border_border = "solid";
    const bw = opts.borderWidth ?? 1;
    s._border_width = box(bw, bw, bw, bw, "px", true);
    s._border_color = opts.borderColor;
  }
  if (opts.radius !== undefined) {
    s._border_radius = box(opts.radius, opts.radius, opts.radius, opts.radius, "px", true);
  }
  if (opts.pad) s._padding = box(...opts.pad);
  if (opts.margin) s._margin = box(...opts.margin);
  if (opts.cssClass) s._css_classes = opts.cssClass;
  return {
    id: uid(),
    elType: "widget",
    isInner: false,
    widgetType: "heading",
    settings: opts.extra ? { ...s, ...opts.extra } : s,
    elements: [],
  };
}

export function nativeText(opts: {
  html: string;
  align?: "right" | "center" | "left";
  color?: string;
  fontFamily?: string;
  size?: number;
  weight?: string;
  lineHeight?: number;
  bg?: string;
  borderColor?: string;
  radius?: number;
  pad?: [number, number, number, number];
  cssClass?: string;
}): ElementorNode {
  const s: Record<string, unknown> = {
    editor: opts.html,
    align: opts.align || "right",
    typography_typography: "custom",
    typography_font_family: opts.fontFamily || "Vazirmatn",
  };
  if (opts.color) s.text_color = opts.color;
  if (opts.size) s.typography_font_size = { unit: "px", size: opts.size };
  if (opts.weight) s.typography_font_weight = opts.weight;
  if (opts.lineHeight) s.typography_line_height = { unit: "em", size: opts.lineHeight };
  if (opts.bg) {
    s._background_background = "classic";
    s._background_color = opts.bg;
  }
  if (opts.borderColor) {
    s._border_border = "solid";
    s._border_width = box(1, 1, 1, 1, "px", true);
    s._border_color = opts.borderColor;
  }
  if (opts.radius !== undefined) {
    s._border_radius = box(opts.radius, opts.radius, opts.radius, opts.radius, "px", true);
  }
  if (opts.pad) s._padding = box(...opts.pad);
  if (opts.cssClass) s._css_classes = opts.cssClass;
  return {
    id: uid(),
    elType: "widget",
    isInner: false,
    widgetType: "text-editor",
    settings: s,
    elements: [],
  };
}

export function nativeButton(opts: {
  text: string;
  url: string;
  align?: "right" | "center" | "left" | "justify";
  color?: string;
  bg?: string;
  borderColor?: string;
  borderWidth?: number;
  radius?: number;
  pad?: [number, number, number, number];
  size?: number;
  weight?: string;
  cssClass?: string;
}): ElementorNode {
  const r = opts.radius ?? 10;
  const bw = opts.borderWidth ?? (opts.borderColor ? 1 : 0);
  const p = opts.pad || [12, 24, 12, 24];
  const s: Record<string, unknown> = {
    text: opts.text,
    link: { url: opts.url, is_external: "", nofollow: "" },
    align: opts.align || "right",
    button_text_color: opts.color || "#FFFFFF",
    background_background: "classic",
    background_color: opts.bg || "#171416",
    border_radius: box(r, r, r, r, "px", true),
    text_padding: box(...p),
    typography_typography: "custom",
    typography_font_family: "Vazirmatn",
    typography_font_size: { unit: "px", size: opts.size || 13 },
    typography_font_weight: opts.weight || "800",
  };
  if (opts.borderColor) {
    s.border_border = "solid";
    s.border_width = box(bw, bw, bw, bw, "px", true);
    s.border_color = opts.borderColor;
  }
  if (opts.cssClass) s._css_classes = opts.cssClass;
  return {
    id: uid(),
    elType: "widget",
    isInner: false,
    widgetType: "button",
    settings: s,
    elements: [],
  };
}

export function nativeImage(opts: {
  filename: string;
  heightPx?: number;
  widthPct?: number;
  fit?: "cover" | "contain";
  radius?: number;
  borderColor?: string;
  borderWidth?: number;
  cssClass?: string;
}): ElementorNode {
  const s: Record<string, unknown> = {
    image: { url: opts.filename, id: "" },
    image_size: "full",
    width: { unit: "%", size: opts.widthPct ?? 100 },
    "object-fit": opts.fit || "cover",
  };
  if (opts.heightPx) s.height = { unit: "px", size: opts.heightPx };
  if (opts.radius !== undefined) {
    s.image_border_radius = box(opts.radius, opts.radius, opts.radius, opts.radius, "px", true);
  }
  if (opts.borderColor) {
    s.image_border_border = "solid";
    const bw = opts.borderWidth ?? 1;
    s.image_border_width = box(bw, bw, bw, bw, "px", true);
    s.image_border_color = opts.borderColor;
  }
  if (opts.cssClass) s._css_classes = opts.cssClass;
  return {
    id: uid(),
    elType: "widget",
    isInner: false,
    widgetType: "image",
    settings: s,
    elements: [],
  };
}

export function nativeAccordion(opts: {
  tabs: Array<{ _id: string; tab_title: string; tab_content: string }>;
  titleColor?: string;
  titleBg?: string;
  activeColor?: string;
  contentBg?: string;
  contentColor?: string;
  borderColor?: string;
  cssClass?: string;
}): ElementorNode {
  return {
    id: uid(),
    elType: "widget",
    isInner: false,
    widgetType: "accordion",
    settings: {
      tabs: opts.tabs,
      title_html_tag: "div",
      border_width: { unit: "px", size: 1 },
      border_color: opts.borderColor || "rgba(0,0,0,0.14)",
      title_color: opts.titleColor || "#1A0F14",
      title_background: opts.titleBg || "#FFFFFF",
      tab_active_color: opts.activeColor || "#E8546B",
      content_background_color: opts.contentBg || "#FFFFFF",
      content_color: opts.contentColor || "#1A0F14",
      title_typography_typography: "custom",
      title_typography_font_family: "Vazirmatn",
      title_typography_font_size: { unit: "px", size: 14 },
      title_typography_font_weight: "800",
      content_typography_typography: "custom",
      content_typography_font_family: "Vazirmatn",
      content_typography_font_size: { unit: "px", size: 13 },
      _css_classes: opts.cssClass || "arka-faq-native",
    },
    elements: [],
  };
}

export function buildTrustStripContainer(opts: {
  sectionId: string;
  rootBg: string;
  cardBg: string;
  textColor: string;
  accentColor: string;
  items: Array<{ icon: string; title: string; subtitle: string }>;
}): ElementorNode {
  const colPct = opts.items.length >= 5 ? 18.8 : 23.5;
  return container(
    {
      _element_id: opts.sectionId,
      content_width: "boxed",
      boxed_width: { unit: "px", size: 1360 },
      background_background: "classic",
      background_color: opts.rootBg,
      border_border: "solid",
      border_width: box(1, 0, 0, 0),
      border_color: "#e4e4e7",
      padding: box(24, 20, 24, 20),
      flex_direction: "row",
      flex_wrap: "wrap",
      flex_gap: gap(14),
    },
    opts.items.map((it) =>
      innerContainer(
        {
          width: { unit: "%", size: colPct },
          width_tablet: { unit: "%", size: 48.5 },
          width_mobile: { unit: "%", size: 100 },
          background_background: "classic",
          background_color: opts.cardBg,
          border_border: "solid",
          border_width: box(1, 1, 1, 1, "px", true),
          border_color: "#e4e4e7",
          border_radius: box(14, 14, 14, 14, "px", true),
          padding: box(16, 16, 16, 16, "px", true),
          flex_direction: "row",
          flex_align_items: "center",
          flex_gap: gap(12),
        },
        [
          nativeHeading({
            title: it.icon,
            tag: "span",
            color: opts.accentColor,
            size: 22,
            weight: "900",
            cssClass: "arka-inline-w",
          }),
          innerContainer(
            {
              flex_direction: "column",
              flex_gap: gap(2),
              padding: box(0, 0, 0, 0, "px", true),
            },
            [
              nativeHeading({
                title: it.title,
                tag: "div",
                color: opts.textColor,
                size: 13,
                weight: "900",
              }),
              nativeText({
                html: `<p style="margin:0;opacity:0.68;">${it.subtitle}</p>`,
                color: opts.textColor,
                size: 11,
              }),
            ]
          ),
        ]
      )
    )
  );
}

export const COSMETICS_ALL_PRODUCTS = [
  {
    _id: "cp1",
    title: "سرم احیاکننده هیالورونیک اسید ۲٪ لومین اسکین",
    brand_or_cat: "مراقبت پوست",
    subtitle: "لومین اسکین · ۳۰ میلی‌لیتر",
    price: 1280000,
    old_price: 1490000,
    discount_pct: 14,
    rating: "4.9",
    shades_csv: "",
    image: { url: "cosmetics_skincare_dropper_1796303325499.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "cp2",
    title: "رژلب جامد مات مخملی میسون بوته سری Velvet",
    brand_or_cat: "آرایش چهره",
    subtitle: "میسون بوته · ۴ گرم",
    price: 841500,
    old_price: 990000,
    discount_pct: 15,
    rating: "4.8",
    shades_csv: "رز چوبی:#9E5B61,توت عنابی:#7A263C,مرجانی گرم:#C86D58",
    image: { url: "cosmetics_makeup_kit_1796303326826.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "cp3",
    title: "کرم مرطوب‌کننده پپتید بازسازی‌کننده لومین اسکین",
    brand_or_cat: "مراقبت پوست",
    subtitle: "لومین اسکین · ۵۰ میلی‌لیتر",
    price: 1590000,
    old_price: 1850000,
    discount_pct: 14,
    rating: "4.7",
    shades_csv: "",
    image: { url: "cosmetics_hero_editorial_1796303326874.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "cp4",
    title: "رژگونه پودری فشرده ابریشمی گلوم پاریس Eclat",
    brand_or_cat: "آرایش چهره",
    subtitle: "گلوم پاریس · ۸ گرم",
    price: 1120000,
    old_price: 1320000,
    discount_pct: 15,
    rating: "4.8",
    shades_csv: "رز خاکی:#C48A84,تراکوتا هلویی:#D28A6C,صورتی پودری:#DFA3A8",
    image: { url: "cosmetics_makeup_kit_1796303326826.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "cp5",
    title: "ادو پرفیوم زنانه لومیر دوره میسون دو سوا",
    brand_or_cat: "عطر و بدن",
    subtitle: "میسون دو سوا · ۵۰ میلی‌لیتر",
    price: 3850000,
    old_price: 4400000,
    discount_pct: 13,
    rating: "4.9",
    shades_csv: "",
    image: { url: "cosmetics_perfume_amber_1796303326308.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "cp6",
    title: "سرم روشن‌کننده و ضدلک نیاسینامید ۱۰٪ آئورا",
    brand_or_cat: "مراقبت پوست",
    subtitle: "آئورا اسکین · ۳۰ میلی‌لیتر",
    price: 950000,
    old_price: 1120000,
    discount_pct: 15,
    rating: "4.6",
    shades_csv: "",
    image: { url: "cosmetics_skincare_dropper_1796303325499.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "cp7",
    title: "کرم‌پودر مات کاور بالا و سبک این‌لی پلاس",
    brand_or_cat: "آرایش چهره",
    subtitle: "این‌لی پلاس · ۳۰ میلی‌لیتر",
    price: 1625000,
    old_price: 1950000,
    discount_pct: 17,
    rating: "4.7",
    shades_csv: "عاجی روشن:#EED6C4,بژ طبیعی:#DFB89B,کاراملی ملایم:#C89572",
    image: { url: "cosmetics_hero_editorial_1796303326874.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "cp8",
    title: "بادی میست ابریشم و عنبر ملایم میسون دو سوا",
    brand_or_cat: "عطر و بدن",
    subtitle: "میسون دو سوا · ۱۰۰ میلی‌لیتر",
    price: 1640000,
    old_price: 1850000,
    discount_pct: 11,
    rating: "4.8",
    shades_csv: "",
    image: { url: "cosmetics_perfume_amber_1796303326308.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "cp9",
    title: "فلوئید ضدآفتاب سبک و بی‌رنگ SPF50 سینره کلین",
    brand_or_cat: "مراقبت پوست",
    subtitle: "سینره کلین · ۵۰ میلی‌لیتر",
    price: 750000,
    old_price: 890000,
    discount_pct: 16,
    rating: "4.9",
    shades_csv: "",
    image: { url: "pharmacy_supplements_bottle_1796303328285.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "cp10",
    title: "کرم ترمیم و آبرسان گیاهی درماکلین",
    brand_or_cat: "مراقبت پوست",
    subtitle: "درماکلین · ۷۵ میلی‌لیتر",
    price: 685000,
    old_price: 790000,
    discount_pct: 13,
    rating: "4.7",
    shades_csv: "",
    image: { url: "pharmacy_hero_botanical_1796300285529.jpg" },
    btn_text: "افزودن به سبد",
  },
];

export const DIGITAL_ALL_PRODUCTS = [
  {
    _id: "dp1",
    title: "گوشی موبایل نوا پرو الترا ۵G ظرفیت ۲۵۶ گیگابایت",
    brand_or_cat: "موبایل",
    subtitle: "نوا تک · رجیستر شده",
    price: 68500000,
    old_price: 74900000,
    discount_pct: 9,
    rating: "4.9",
    specs_4lines: "پردازنده|پردازنده ۸ هسته‌ای ۳nm\nرم|۱۲ گیگابایت\nحافظه|۲۵۶ گیگابایت\nنمایشگر|۶٫۸ اینچ LTPO OLED · ۱۲۰Hz",
    image: { url: "digital_light_phone_hero_1796301878615.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "dp2",
    title: "لپ‌تاپ ۱۶ اینچی آرکا کربن X16 استودیو i7",
    brand_or_cat: "لپ‌تاپ و تبلت",
    subtitle: "آرکا سیستم · گارانتی ۱۸ ماهه",
    price: 94200000,
    old_price: 103000000,
    discount_pct: 9,
    rating: "4.8",
    specs_4lines: "پردازنده|Core i7 13700H\nگرافیک|RTX 4050 6GB\nرم|۱۶ گیگابایت DDR5\nحافظه|۱ ترابایت SSD NVMe",
    image: { url: "digital_light_laptop_1796301877367.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "dp3",
    title: "گوشی موبایل کامپکت تیتانیوم ایر ۱۴ حافظه ۲۵۶ گیگابایت",
    brand_or_cat: "موبایل",
    subtitle: "نوا تک",
    price: 51800000,
    old_price: 56500000,
    discount_pct: 8,
    rating: "4.7",
    specs_4lines: "پردازنده|تراشه پرچم‌دار ۴nm\nرم|۸ گیگابایت\nحافظه|۲۵۶ گیگابایت\nنمایشگر|۶٫۲ اینچ AMOLED · ۱۲۰Hz",
    image: { url: "digital_light_phone_hero_1796301878615.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "dp4",
    title: "هندزفری بی‌سیم ساوندلب پالس ۳ پرو اصلی با گارانتی",
    brand_or_cat: "هدفون و صدا",
    subtitle: "ساوندلب",
    price: 11400000,
    old_price: 13200000,
    discount_pct: 14,
    rating: "4.9",
    specs_4lines: "پردازنده|تراشه DSP دوهسته‌ای\nنویزکنسلینگ|حذف نویز ۴۸dB\nاتصال|بلوتوث ۵٫۴\nباتری|۳۸ ساعت با کیس",
    image: { url: "digital_light_headphones_1796301877442.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "dp5",
    title: "تبلت حرفه‌ای اسلیت ۱۱ پرو همراه قلم نوری اصلی",
    brand_or_cat: "لپ‌تاپ و تبلت",
    subtitle: "آرکا سیستم",
    price: 44600000,
    old_price: 48900000,
    discount_pct: 9,
    rating: "4.8",
    specs_4lines: "پردازنده|تراشه ۸ هسته‌ای پرو\nگرافیک|گرافیک ۱۰ هسته‌ای\nرم|۱۲ گیگابایت\nحافظه|۲۵۶ گیگابایت",
    image: { url: "digital_light_laptop_1796301877367.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "dp6",
    title: "هدفون بی‌سیم روگوشی استودیو وان ANC با کدک Hi-Res",
    brand_or_cat: "هدفون و صدا",
    subtitle: "ساوندلب",
    price: 18900000,
    old_price: 22400000,
    discount_pct: 16,
    rating: "4.9",
    specs_4lines: "درایور|۴۰mm تیتانیوم\nنویزکنسلینگ|تطبیقی هوشمند\nاتصال|هم‌زمان ۲ دستگاه\nباتری|۵۵ ساعت پخش",
    image: { url: "digital_light_headphones_1796301877442.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "dp7",
    title: "ساعت هوشمند اپکس تیتانیوم ۲ بند اقیانوسی",
    brand_or_cat: "ساعت و جانبی",
    subtitle: "نوا تک",
    price: 19500000,
    old_price: 21400000,
    discount_pct: 9,
    rating: "4.8",
    specs_4lines: "موقعیت‌یاب|GPS دوفرکانسه\nشیشه|یاقوتی ضدخش\nنمایشگر|۱٫۵ اینچ AMOLED ۲۰۰۰ نیت\nباتری|تا ۱۰ روز شارژدهی",
    image: { url: "digital_light_watch_1796301878540.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "dp8",
    title: "پاوربانک و آداپتور GaN ۱۰۰ وات پرسرعت آرکا",
    brand_or_cat: "ساعت و جانبی",
    subtitle: "آرکا سیستم",
    price: 4950000,
    old_price: 5900000,
    discount_pct: 16,
    rating: "4.9",
    specs_4lines: "فناوری|GaN کم‌حرارت\nظرفیت|۲۰٬۰۰۰ میلی‌آمپرساعت\nپورت|۲ پورت USB-C PD\nتوان|۱۰۰ وات",
    image: { url: "digital_light_watch_1796301878540.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "dp9",
    title: "لپ‌تاپ ۱۵٫۶ اینچی گیمینگ تایفون LOQ RTX 4060",
    brand_or_cat: "لپ‌تاپ و تبلت",
    subtitle: "گیمینگ · آرکا سیستم",
    price: 89400000,
    old_price: 96000000,
    discount_pct: 7,
    rating: "4.9",
    specs_4lines: "پردازنده|Core i7 13650HX\nگرافیک|RTX 4060 8GB\nرم|۱۶ گیگابایت\nحافظه|۱ ترابایت SSD",
    image: { url: "digital_light_laptop_1796301877367.jpg" },
    btn_text: "افزودن به سبد",
  },
  {
    _id: "dp10",
    title: "لپ‌تاپ ۱۵ اینچی اداری و حسابداری ویووبوک Slim i5",
    brand_or_cat: "لپ‌تاپ و تبلت",
    subtitle: "اداری و حسابداری",
    price: 41700000,
    old_price: 44500000,
    discount_pct: 6,
    rating: "4.7",
    specs_4lines: "پردازنده|Core i5 1335U\nگرافیک|Intel Iris Xe\nرم|۱۶ گیگابایت\nحافظه|۵۱۲ گیگابایت SSD",
    image: { url: "digital_light_laptop_1796301877367.jpg" },
    btn_text: "افزودن به سبد",
  },
];

export function serializeTemplate(title: string, content: ElementorNode[]): string {
  return JSON.stringify(
    {
      version: "0.4",
      title,
      type: "page",
      content,
    },
    null,
    2
  );
}
