import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { Award, CheckCircle2, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles, Truck } from "lucide-react";
import "./theme.css";
import { GOLD_CONFIG } from "./config";
import { EslimiDivider, GirihBackdrop, TazhibCorner, ToranjMedallion } from "./components/PersianOrnaments";
import { GoldPriceCalculator, GoldProduct, GoldProductDrawer, GoldSavingsPlanner } from "./components/GoldInteractive";
import { CustomCursor } from "../../shared/motion/CustomCursor";
import { Reveal, SplitText } from "../../shared/motion/MotionPrimitives";
import { StoriesRail } from "../../shared/components/Stories";
import { BackToArkaPill, RouteMeta, SafeImage, useRouteTransition } from "../../shared/components/UiPrimitives";
import { DemoContactPanel, DemoPageKey, normalizeDemoPage } from "../../shared/components/DemoSubpages";
import { SearchGroundingWidget } from "../../shared/components/SearchGroundingWidget";
import { formatNumberFa, formatToman, toFa } from "../../shared/utils/persian";
import { useLenisScroll } from "../../shared/motion/LenisProvider";

export default function GoldSite() {
  const { page } = useParams<{ page?: string }>();
  const activePage: DemoPageKey = normalizeDemoPage(page);
  const go = useRouteTransition();
  const { scrollTo } = useLenisScroll();
  const [live18, setLive18] = useState(GOLD_CONFIG.baseGold18Price);
  const [selectedCategory, setSelectedCategory] = useState("همه");
  const [selectedKarat, setSelectedKarat] = useState<number>(0);
  const [heroFinish, setHeroFinish] = useState<"yellow" | "turquoise" | "bridal">("yellow");
  const [activeProduct, setActiveProduct] = useState<GoldProduct | null>(null);
  const [consultName, setConsultName] = useState("");
  const [consultPhone, setConsultPhone] = useState("");
  const [consultTopic, setConsultTopic] = useState("خرید سرویس عروس");
  const [consultSent, setConsultSent] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLive18((prev) => {
        const delta = Math.round((Math.random() - 0.48) * 14000);
        return Math.max(6100000, prev + delta);
      });
    }, 5500);
    return () => window.clearInterval(id);
  }, []);

  const filteredProducts = useMemo(() => {
    return GOLD_CONFIG.products.filter((p) => {
      if (selectedCategory !== "همه" && p.category !== selectedCategory) return false;
      if (selectedKarat !== 0 && p.karat !== selectedKarat) return false;
      return true;
    });
  }, [selectedCategory, selectedKarat]);

  const calcEstimatedPrice = (p: GoldProduct) => {
    const ratio = p.karat === 18 ? 1 : p.karat === 21 ? 21 / 18 : 24 / 18;
    const raw = p.weight * live18 * ratio;
    const ajrat = raw * (p.ajratPercent / 100);
    const profit = (raw + ajrat) * (p.profitPercent / 100);
    const tax = (ajrat + profit) * 0.1;
    return raw + ajrat + profit + tax;
  };

  const navigatePage = (next: DemoPageKey, anchor?: string) => {
    const target = next === "home" ? "/gold" : `/gold/${next}`;
    go(target);
    window.setTimeout(() => {
      if (anchor) scrollTo(anchor, -70);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }, 60);
  };

  const navLinks: { key: DemoPageKey; label: string }[] = [
    { key: "home", label: "خانه" },
    { key: "shop", label: "گنجینه آثار" },
    { key: "about", label: "کارگاه زرگری" },
    { key: "contact", label: "تماس و مشاوره" },
  ];

  const metaByPage: Record<DemoPageKey, { title: string; desc: string }> = {
    home: {
      title: `${GOLD_CONFIG.brand.name} | ${GOLD_CONFIG.brand.tagline}`,
      desc: GOLD_CONFIG.brand.description,
    },
    shop: {
      title: `ویترین آثار طلا، سکه و سرویس عروس | ${GOLD_CONFIG.brand.name}`,
      desc: "مشاهده و محاسبه آنلاین قیمت جواهرات عیار ۱۸، فیروزه نیشابور و شمش بانکی.",
    },
    about: {
      title: `درباره کارگاه زرگری و منشور اصالت | ${GOLD_CONFIG.brand.name}`,
      desc: "آشنایی با استانداردهای حکاکی، مهر اتحادیه و مراحل ساخت جواهرات اصیل ایرانی.",
    },
    contact: {
      title: `تماس و تعیین وقت سالن VIP | ${GOLD_CONFIG.brand.name}`,
      desc: `رزرو مشاوره حضوری و ارتباط با ${GOLD_CONFIG.brand.name}: ${GOLD_CONFIG.brand.address}`,
    },
  };

  return (
    <div className="gold-theme min-h-screen relative overflow-x-hidden pb-16 sm:pb-0">
      <RouteMeta
        title={metaByPage[activePage].title}
        description={metaByPage[activePage].desc}
        schemaType="JewelryStore"
        schemaData={{
          telephone: GOLD_CONFIG.brand.phone,
          address: GOLD_CONFIG.brand.address,
        }}
      />
      <CustomCursor accentColor="#C9A24B" />
      <BackToArkaPill className="bg-[#06141B] text-[#F5EFE2] border-[#C9A24B]/40" />

      {/* Top Assay Rate Bar */}
      <div className="bg-[#051118] border-b border-[#C9A24B]/25 py-2 px-4 text-xs text-[#F5EFE2]/90">
        <div className="max-w-[1340px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>
              تابلو طلای ۱۸ عیار: <strong className="text-[#E7CF8E] tabular-nums">{formatToman(live18)}</strong>
            </span>
            <span aria-hidden="true" className="opacity-30">|</span>
            <span>
              مثقال آب‌شده: <strong className="text-[#2BA8A0] tabular-nums">{formatToman(live18 * 4.3318)}</strong>
            </span>
          </div>
          <span className="text-[11px] text-[#E7CF8E]/80">{GOLD_CONFIG.brand.unionCode}</span>
        </div>
      </div>

      {/* Architectural Maison Header (Flat hairline bar, sharp rectangular CTA) */}
      <header className="sticky top-0 z-50 bg-[#081C26]/95 backdrop-blur-md border-b border-[#C9A24B]/30">
        <div className="max-w-[1340px] mx-auto px-5 md:px-10 py-4 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => navigatePage("home")} className="font-gold-display text-2xl md:text-3xl font-bold text-[#E7CF8E] whitespace-nowrap shrink-0">
              {GOLD_CONFIG.brand.name}
            </button>
            <span className="hidden lg:inline-block font-latin-serif italic text-xs text-[#C9A24B]/70 border-r border-[#C9A24B]/30 pr-4">
              {GOLD_CONFIG.brand.latinTitle}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-xs font-bold text-[#F5EFE2]/80">
            {navLinks.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => navigatePage(item.key)}
                className={`transition-colors whitespace-nowrap shrink-0 ${
                  activePage === item.key ? "text-[#E7CF8E] border-b border-[#E7CF8E] pb-1" : "hover:text-[#E7CF8E]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => navigatePage("contact")}
            className="px-5 py-2.5 border border-[#C9A24B] bg-[#C9A24B] text-[#081C26] text-xs font-bold hover:bg-[#F5EFE2] transition-colors whitespace-nowrap shrink-0"
          >
            وقت مشاوره حضوری
          </button>
        </div>
      </header>

      {activePage === "home" ? (
      <>
      {/* ARCHITECTURAL MUSEUM HERO */}
      <section className="relative py-12 md:py-16 border-b border-[#C9A24B]/20 overflow-hidden">
        <GirihBackdrop opacity={0.04} />
        <div className="max-w-[1340px] mx-auto px-5 md:px-10 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-3 text-xs text-[#C9A24B] border-b border-[#C9A24B]/40 pb-1.5">
                <span>گالری زرگری سنتی و معاصر</span>
                <span>·</span>
                <span className="font-mono-tech">750 / 875 / 995</span>
              </div>

              <SplitText
                as="h1"
                text={GOLD_CONFIG.brand.tagline}
                className="font-gold-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.06] gold-foil-text text-balance"
              />
              <p className="text-sm md:text-base text-[#F5EFE2]/80 leading-relaxed max-w-xl">
                {GOLD_CONFIG.brand.description}
              </p>

              {/* Editorial Specimen Switcher (Underlined index tabs, zero pills) */}
              <div className="flex flex-wrap items-center gap-5 pt-1 border-b border-[#C9A24B]/20 pb-3">
                {[
                  { id: "yellow", label: "۰۱ · فیروزه‌کوب نیشابور" },
                  { id: "bridal", label: "۰۲ · سرویس عروس شاه‌عباسی" },
                  { id: "turquoise", label: "۰۳ · دست‌ساز عیار ۱۸" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setHeroFinish(opt.id as "yellow" | "turquoise" | "bridal")}
                    className={`text-xs font-bold pb-1 border-b-2 transition-colors ${
                      heroFinish === opt.id
                        ? "border-[#E7CF8E] text-[#E7CF8E]"
                        : "border-transparent text-[#F5EFE2]/55 hover:text-[#F5EFE2]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollTo("#gold-catalog", -70)}
                  className="px-7 py-3.5 bg-[#C9A24B] text-[#081C26] font-bold text-sm hover:bg-[#F5EFE2] transition-colors"
                >
                  مشاهده گنجینه آثار
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("#gold-calculator", -70)}
                  className="px-6 py-3.5 border border-[#C9A24B]/60 text-[#F5EFE2] font-bold text-sm hover:bg-white/5 transition-colors"
                >
                  محاسبه شفاف فاکتور
                </button>
              </div>
            </div>

            {/* Sharp Museum Specimen Plate */}
            <div className="lg:col-span-6">
              <div className="relative p-3 border border-[#C9A24B]/50 bg-[#051118]">
                <TazhibCorner className="w-10 h-10 absolute top-1 right-1 z-20 opacity-80" />
                <TazhibCorner className="w-10 h-10 absolute top-1 left-1 z-20 -scale-x-100 opacity-80" />

                <div className="aspect-[4/3] overflow-hidden relative bg-[#040D12]">
                  <SafeImage
                    src={heroFinish === "bridal" ? GOLD_CONFIG.media.bridalParure : GOLD_CONFIG.media.heroCraft}
                    alt="جواهرات دست‌ساز زرگری آرکا"
                    className="w-full h-full transition-transform duration-700 hover:scale-105"
                  />
                </div>

                <div className="pt-3 px-1 flex items-center justify-between gap-4 border-t border-[#C9A24B]/20 mt-3 text-xs">
                  <div>
                    <p className="text-[#E7CF8E] font-bold">
                      {heroFinish === "bridal" ? "سرویس کامل عروس · وزن قابل تنظیم" : "کلکسیون فیروزه نیشابور · عیار ۱۸"}
                    </p>
                    <p className="text-[11px] text-[#F5EFE2]/65 mt-0.5">
                      همراه با شناسنامه کارگاه، مهر استاندارد T و ضمانت بازخرید
                    </p>
                  </div>
                  <span className="font-mono-tech text-xs px-2.5 py-1 border border-[#C9A24B]/50 text-[#E7CF8E]">
                    AU 750
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORIES RAIL */}
      <section className="max-w-[1340px] mx-auto px-5 md:px-10 py-8">
        <StoriesRail
          highlights={GOLD_CONFIG.stories}
          heading="گنجینه‌های آرکا"
          subheading="کلیپ‌های کارگاه زرگری، ست‌های عروس و شمش‌های بانکی"
          theme="dark"
          onAction={() => scrollTo("#gold-catalog", -70)}
        />
      </section>

      <div className="max-w-[1340px] mx-auto px-5 md:px-10">
        <EslimiDivider />
      </div>

      {/* COLLECTIONS INDEX LEDGER */}
      <section id="gold-collections" className="py-12 max-w-[1340px] mx-auto px-5 md:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 border-b border-[#C9A24B]/25 pb-5">
          <div>
            <p className="text-xs text-[#2BA8A0] font-bold mb-1">تالارهای هفت‌گانه گالری</p>
            <h2 className="font-gold-display text-3xl md:text-5xl font-bold text-[#E7CF8E]">
              کلکسیون‌های اصیل زرگری
            </h2>
          </div>
          <p className="text-xs text-[#F5EFE2]/65">برای فیلتر آثار روی هر تالار کلیک کنید</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border-t border-r border-[#C9A24B]/25">
          {GOLD_CONFIG.collections.map((col) => {
            const active = selectedCategory === col.title;
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(col.title);
                  scrollTo("#gold-catalog", -70);
                }}
                className={`group border-b border-l border-[#C9A24B]/25 p-5 text-right flex flex-col justify-between min-h-[168px] transition-colors ${
                  active ? "bg-[#3D0C16]" : "bg-[#06141B] hover:bg-[#0B2330]"
                }`}
              >
                <ToranjMedallion className="w-10 h-10 opacity-75 group-hover:opacity-100 transition-opacity" />
                <div className="mt-5">
                  <h3 className="font-gold-title text-lg font-bold text-[#F5EFE2]">{col.title}</h3>
                  <p className="text-[11px] text-[#C9A24B] mt-1 tabular-nums">{col.count}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* PRODUCT CATALOG WITH SHARP MUSEUM SPECIMEN CARDS */}
      <section id="gold-catalog" className="py-12 max-w-[1340px] mx-auto px-5 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs text-[#2BA8A0] font-bold mb-1.5">ویترین تخصصی گالری</p>
            <h2 className="font-gold-display text-3xl md:text-5xl font-bold text-[#E7CF8E]">
              آثار آماده تحویل و حکاکی
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["همه", "انگشتر", "دستبند", "گوشواره", "سرویس عروس", "النگو", "سکه و شمش"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-bold border transition-colors ${
                  selectedCategory === cat
                    ? "bg-[#C9A24B] text-[#081C26] border-[#C9A24B]"
                    : "border-[#C9A24B]/30 text-[#F5EFE2]/80 hover:border-[#C9A24B]"
                }`}
              >
                {cat}
              </button>
            ))}
            {[0, 18, 21, 24].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setSelectedKarat(k)}
                className={`px-3 py-2 text-xs font-bold border ${
                  selectedKarat === k
                    ? "bg-[#2BA8A0] text-[#051118] border-[#2BA8A0]"
                    : "border-white/20 text-[#F5EFE2]/70"
                }`}
              >
                {k === 0 ? "همه عیارها" : `عیار ${toFa(k)}`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              onClick={() => setActiveProduct(product)}
              data-cursor="view"
              className="group cursor-pointer bg-[#06141B] border border-[#C9A24B]/30 hover:border-[#C9A24B] transition-colors flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#040D12] relative border-b border-[#C9A24B]/20">
                <SafeImage
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#051118]/90 border border-[#C9A24B]/40 font-mono-tech text-[11px] text-[#E7CF8E]">
                  {product.code}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#2BA8A0] border-b border-white/10 pb-2 mb-3">
                    <span>{product.category}</span>
                    <span className="tabular-nums">
                      عیار {toFa(product.karat)} · {formatNumberFa(product.weight, 1)} گرم
                    </span>
                  </div>
                  <h3 className="font-gold-title text-xl font-bold text-[#F5EFE2]">{product.name}</h3>
                  <p className="text-xs text-[#F5EFE2]/70 mt-2 leading-relaxed">{product.description}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#C9A24B]/25 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] text-[#F5EFE2]/55 block">بهای برآوردی با تابلو لحظه‌ای</span>
                    <span className="font-bold text-sm text-[#E7CF8E] tabular-nums">
                      {formatToman(calcEstimatedPrice(product))}
                    </span>
                  </div>
                  <span className="px-3 py-1.5 border border-[#C9A24B]/40 text-xs font-bold text-[#F5EFE2] group-hover:bg-[#C9A24B] group-hover:text-[#081C26] transition-colors">
                    مشاهده شناسنامه
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* GOLD PRICE CALCULATOR + GROUNDING */}
      <section id="gold-calculator" className="py-12 max-w-[1340px] mx-auto px-5 md:px-10 space-y-8">
        <GoldPriceCalculator liveBase18={live18} />
        <SearchGroundingWidget
          domain="gold"
          title="استعلام زنده قیمت جهانی اونس، طلای ۱۸ عیار و سکه"
          subtitle="گزارش لحظه‌ای نرخ بازار و اخبار طلا با استناد به منابع معتبر جستجوی وب"
          suggestions={[
            "قیمت روز طلای ۱۸ عیار و سکه امامی امروز",
            "قیمت جهانی اونس طلا امروز چند دلار است؟",
            "تفاوت اجرت طلای دست‌ساز و ماشینی چیست؟",
          ]}
          containerClass="rounded-none bg-[#06141B] border border-[#C9A24B]/35 text-[#F5EFE2]"
          buttonClass="rounded-none bg-[#C9A24B] text-[#081C26]"
          accentTextClass="text-[#E7CF8E]"
        />
      </section>

      {/* BRIDAL MONOGRAPH */}
      <section className="py-16 md:py-20 bg-[#3D0C16] border-y border-[#C9A24B]/40 relative overflow-hidden">
        <GirihBackdrop opacity={0.04} />
        <div className="max-w-[1340px] mx-auto px-5 md:px-10 relative z-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] gold-arch-portal overflow-hidden border-2 border-[#C9A24B]/80 shadow-2xl">
              <SafeImage
                src={GOLD_CONFIG.media.bridalParure}
                alt="سرویس عروس طلا و جواهر آرکا"
                className="w-full h-full"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs text-[#E7CF8E] font-bold">تالار تشریفات و سرویس عروس</p>
            <h2 className="font-gold-display text-4xl md:text-6xl font-bold text-[#F5EFE2] leading-tight">
              شکوه عروسی ایرانی در طوق‌های زرین آرکا
            </h2>
            <p className="text-sm md:text-base text-[#F5EFE2]/85 leading-relaxed">
              هر سرویس عروس در گالری آرکا بر اساس قد، یقه لباس و رنگ پوست شما شخصی‌سازی می‌شود. امکان سفارش با وزن دلخواه، تغییر نگین و تنظیم قفل‌های ایمنی دوطبقه وجود دارد.
            </p>
            <div className="grid sm:grid-cols-2 border border-[#C9A24B]/40 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-[#C9A24B]/30 bg-black/25">
              <div className="p-5">
                <p className="font-bold text-sm text-[#E7CF8E]">پرو اختصاصی در سالن VIP</p>
                <p className="text-xs opacity-80 mt-1.5">امکان امتحان مدل‌ها با نورپردازی شبیه تالار</p>
              </div>
              <div className="p-5">
                <p className="font-bold text-sm text-[#E7CF8E]">تعویض بدون کسر اجرت تا ۳۰ روز</p>
                <p className="text-xs opacity-80 mt-1.5">ویژه خریداران سرویس کامل عروس و داماد</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CRAFTSMANSHIP TABLE (4 joined architectural cells) */}
      <section id="gold-craft" className="py-16 max-w-[1340px] mx-auto px-5 md:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs text-[#C9A24B] font-bold mb-1">روایت زرگری از شمش تا جواهر</p>
            <h2 className="font-gold-display text-3xl md:text-5xl font-bold">چهار ایستگاه خلق یک اثر ماندگار</h2>
          </div>
        </div>

        <div className="grid md:grid-cols-4 border border-[#C9A24B]/35 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-[#C9A24B]/30 bg-[#06141B]">
          {GOLD_CONFIG.craftChapters.map((ch, idx) => (
            <Reveal key={ch.num} delay={idx * 0.05}>
              <div className="h-full p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-gold-display text-4xl text-[#C9A24B]">{ch.num}</span>
                    <Sparkles className="w-4 h-4 text-[#2BA8A0]" />
                  </div>
                  <h3 className="font-gold-title text-xl font-bold text-[#F5EFE2]">{ch.title}</h3>
                  <p className="text-xs text-[#C9A24B] mt-1">{ch.subtitle}</p>
                </div>
                <p className="text-xs text-[#F5EFE2]/75 leading-relaxed mt-5 pt-4 border-t border-white/10">
                  {ch.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* DECREE + SAVINGS PLANNER */}
      <section className="py-10 max-w-[1340px] mx-auto px-5 md:px-10 space-y-10">
        <div className="bg-[#F5EFE2] text-[#081C26] p-7 md:p-10 border-2 border-[#C9A24B]">
          <div className="border-b border-[#081C26]/20 pb-5 mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#3D0C16]">منشور رسمی گالری</p>
              <h3 className="font-gold-display text-3xl md:text-4xl font-bold mt-1">
                ضمانت‌نامه زرین و حقوق خریدار
              </h3>
            </div>
            <span className="font-mono-tech text-xs opacity-60">ARKA CHARTER</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
            {[
              { icon: Award, title: "فاکتور رسمی تفکیک‌شده", desc: "درج دقیق وزن خالص، عیار، اجرت و کد کارگاه" },
              { icon: ShieldCheck, title: "ضمانت بازخرید مادام‌العمر", desc: "بازخرید فوری تمامی قطعات با نرخ رسمی تابلو" },
              { icon: Truck, title: "ارسال بیمه‌شده اختصاصی", desc: "تحویل امن در تهران و شهرستان با بیمه کامل" },
              { icon: Sparkles, title: "بسته‌بندی هدیه درباری", desc: "جعبه مخمل یا خاتم به همراه کارت اصالت ممهور" },
            ].map((item) => (
              <div key={item.title} className="p-4 border border-[#081C26]/20 bg-white/60">
                <item.icon className="w-5 h-5 text-[#3D0C16] mb-3" />
                <h4 className="font-bold text-sm">{item.title}</h4>
                <p className="text-xs opacity-75 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <GoldSavingsPlanner liveBase18={live18} />
      </section>

      {/* TESTIMONIALS + CONSULTATION */}
      <section id="gold-consult" className="py-14 max-w-[1340px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-gold-display text-3xl font-bold text-[#E7CF8E]">تجربه خریداران</h3>
            {GOLD_CONFIG.testimonials.map((t) => (
              <div
                key={t.id}
                className="p-6 bg-[#F5EFE2] text-[#081C26] border border-[#C9A24B] space-y-3"
              >
                <p className="text-sm leading-relaxed">«{t.text}»</p>
                <div className="text-xs font-bold text-[#3D0C16] pt-2 border-t border-[#081C26]/15">
                  {t.author} · {t.city}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 bg-[#06141B] border border-[#C9A24B]/45 p-6 md:p-8">
            <h3 className="font-gold-display text-3xl font-bold text-[#E7CF8E] mb-2">
              درخواست مشاوره اختصاصی یا سفارش ساخت
            </h3>
            <p className="text-xs text-[#F5EFE2]/75 mb-6">
              فرم زیر پیام آماده مشاوره را برای کارشناس زرگری آرکا در واتساپ می‌سازد.
            </p>
            {consultSent ? (
              <div className="p-6 bg-white/5 border border-[#C9A24B]/30 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#2BA8A0] mx-auto" />
                <p className="font-bold">درخواست مشاوره آماده ارسال است</p>
                <a
                  href={`https://wa.me/${GOLD_CONFIG.brand.whatsappPhone}?text=${encodeURIComponent(
                    `سلام گالری طلا و جواهر آرکا، ${consultName} هستم (${consultPhone}). درباره «${consultTopic}» مشاوره می‌خواستم.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#C9A24B] text-[#081C26] font-bold text-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>ادامه در واتساپ</span>
                </a>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setConsultSent(true);
                }}
                className="space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    value={consultName}
                    onChange={(e) => setConsultName(e.target.value)}
                    placeholder="نام و نام خانوادگی"
                    className="h-11 px-4 bg-white/5 border border-[#C9A24B]/35 text-sm focus:outline-none focus:border-[#C9A24B]"
                  />
                  <input
                    required
                    type="tel"
                    value={consultPhone}
                    onChange={(e) => setConsultPhone(e.target.value)}
                    placeholder="شماره تماس (۰۹۱۲۳۴۵۶۷۸۹)"
                    className="h-11 px-4 bg-white/5 border border-[#C9A24B]/35 text-sm focus:outline-none focus:border-[#C9A24B]"
                  />
                </div>
                <select
                  value={consultTopic}
                  onChange={(e) => setConsultTopic(e.target.value)}
                  className="w-full h-11 px-4 bg-[#081C26] border border-[#C9A24B]/35 text-sm focus:outline-none"
                >
                  <option value="خرید سرویس عروس">خرید سرویس عروس</option>
                  <option value="سفارش ساخت و قلم‌زنی اختصاصی">سفارش ساخت و قلم‌زنی اختصاصی</option>
                  <option value="خرید شمش و طرح پس‌انداز طلا">خرید شمش و طرح پس‌انداز طلا</option>
                </select>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#C9A24B] text-[#081C26] font-bold text-sm hover:bg-[#E7CF8E] transition-colors"
                >
                  ثبت و دریافت وقت مشاوره
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
      </>
      ) : null}

      {activePage === "shop" ? (
        <main className="max-w-[1340px] mx-auto px-5 md:px-10 py-12 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#C9A24B]/25 pb-6">
            <div>
              <p className="text-xs text-[#2BA8A0] font-bold mb-1.5">فروشگاه و کاتالوگ اختصاصی زرگری</p>
              <h1 className="font-gold-display text-3xl md:text-5xl font-bold text-[#E7CF8E]">گنجینه آثار آماده تحویل</h1>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["همه", "انگشتر", "دستبند", "گوشواره", "سرویس عروس", "النگو", "سکه و شمش"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-bold border transition-colors ${
                    selectedCategory === cat
                      ? "bg-[#C9A24B] text-[#081C26] border-[#C9A24B]"
                      : "border-[#C9A24B]/30 text-[#F5EFE2]/80 hover:border-[#C9A24B]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                onClick={() => setActiveProduct(product)}
                className="group cursor-pointer bg-[#06141B] border border-[#C9A24B]/30 hover:border-[#C9A24B] transition-colors flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#040D12] relative border-b border-[#C9A24B]/20">
                  <SafeImage src={product.image} alt={product.name} className="w-full h-full group-hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#051118]/90 border border-[#C9A24B]/40 font-mono-tech text-[11px] text-[#E7CF8E]">
                    {product.code}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[#2BA8A0] border-b border-white/10 pb-2 mb-3">
                      <span>{product.category}</span>
                      <span className="tabular-nums">عیار {toFa(product.karat)} · {formatNumberFa(product.weight, 1)} گرم</span>
                    </div>
                    <h2 className="font-gold-title text-xl font-bold text-[#F5EFE2]">{product.name}</h2>
                    <p className="text-xs text-[#F5EFE2]/70 mt-2 leading-relaxed">{product.description}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#C9A24B]/25 flex items-center justify-between">
                    <span className="font-bold text-sm text-[#E7CF8E] tabular-nums">{formatToman(calcEstimatedPrice(product))}</span>
                    <span className="px-3 py-1.5 border border-[#C9A24B]/40 text-xs font-bold">شناسنامه اثر</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <GoldPriceCalculator liveBase18={live18} />
        </main>
      ) : null}

      {activePage === "about" ? (
        <main className="max-w-[1340px] mx-auto px-5 md:px-10 py-12 space-y-12">
          <div className="grid lg:grid-cols-12 gap-10 items-center border border-[#C9A24B]/30 bg-[#06141B] p-6 md:p-10">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs text-[#2BA8A0] font-bold">درباره خانه زرگری آرکا</p>
              <h1 className="font-gold-display text-4xl md:text-5xl font-bold text-[#E7CF8E] leading-tight">
                میراث قلم‌زنی و حکاکی دقیق در عیار استاندارد
              </h1>
              <p className="text-sm text-[#F5EFE2]/80 leading-relaxed">{GOLD_CONFIG.brand.description}</p>
              <p className="text-xs text-[#C9A24B] font-bold">{GOLD_CONFIG.brand.unionCode}</p>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] border border-[#C9A24B]/40 overflow-hidden">
                <SafeImage src={GOLD_CONFIG.media.heroCraft} alt="کارگاه ساخت جواهرات آرکا" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-4 border border-[#C9A24B]/35 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-[#C9A24B]/30 bg-[#06141B]">
            {GOLD_CONFIG.craftChapters.map((ch) => (
              <div key={ch.num} className="p-6 space-y-3">
                <span className="font-gold-display text-3xl text-[#C9A24B]">{ch.num}</span>
                <h2 className="font-gold-title text-xl font-bold text-[#F5EFE2]">{ch.title}</h2>
                <p className="text-xs text-[#F5EFE2]/75 leading-relaxed">{ch.text}</p>
              </div>
            ))}
          </div>
        </main>
      ) : null}

      {activePage === "contact" ? (
        <main className="max-w-[1340px] mx-auto px-5 md:px-10 py-12 space-y-8">
          <div>
            <p className="text-xs text-[#2BA8A0] font-bold">تماس و رزرو سالن اختصاصی</p>
            <h1 className="font-gold-display text-4xl md:text-5xl font-bold text-[#E7CF8E] mt-1">ارتباط با گالری طلا و جواهر آرکا</h1>
          </div>

          <DemoContactPanel
            brandName={GOLD_CONFIG.brand.name}
            phone={GOLD_CONFIG.brand.phone}
            address={GOLD_CONFIG.brand.address}
            hours={GOLD_CONFIG.brand.hours}
            instagram={GOLD_CONFIG.brand.instagram}
            topics={["رزرو پرو سرویس عروس VIP", "سفارش ساخت و حکاکی اختصاصی", "استعلام نرخ شمش و بازخرید", "پیگیری مرسوله بیمه‌شده"]}
            theme={{
              surfaceClass: "bg-[#06141B] border border-[#C9A24B]/40",
              inputClass: "bg-white/5 border border-[#C9A24B]/35 focus:border-[#C9A24B] text-[#F5EFE2]",
              buttonClass: "bg-[#C9A24B] text-[#081C26] hover:bg-[#E7CF8E] transition-colors",
              accentTextClass: "text-[#E7CF8E]",
              mutedTextClass: "text-[#F5EFE2]/75",
            }}
          />
        </main>
      ) : null}

      {/* ARCHITECTURAL COLOPHON FOOTER */}
      <footer className="bg-[#051118] border-t border-[#C9A24B]/35 py-12 px-5 md:px-10">
        <div className="max-w-[1340px] mx-auto grid md:grid-cols-12 gap-8 items-start text-xs">
          <div className="md:col-span-4 space-y-2">
            <p className="font-gold-display text-3xl text-[#E7CF8E]">{GOLD_CONFIG.brand.name}</p>
            <p className="text-[#F5EFE2]/70 leading-relaxed max-w-sm">
              {GOLD_CONFIG.brand.description}
            </p>
          </div>

          <div className="md:col-span-2 space-y-2 border-r border-[#C9A24B]/20 pr-5">
            <p className="font-bold text-[#E7CF8E]">صفحات گالری</p>
            <div className="flex flex-col items-start gap-1.5">
              {navLinks.map((n) => (
                <button key={n.key} type="button" onClick={() => navigatePage(n.key)} className="text-[#F5EFE2]/75 hover:text-[#E7CF8E]">
                  {n.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-2 border-r border-[#C9A24B]/20 pr-5">
            <p className="font-bold text-[#E7CF8E]">نشانی شعب و ساعت پذیرش</p>
            <p className="text-[#F5EFE2]/80 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#2BA8A0] shrink-0 mt-0.5" />
              <span>{GOLD_CONFIG.brand.address}</span>
            </p>
            <p className="text-[#F5EFE2]/65">{GOLD_CONFIG.brand.hours}</p>
          </div>

          <div className="md:col-span-3 space-y-2 border-r border-[#C9A24B]/20 pr-5">
            <p className="font-bold text-[#E7CF8E]">ارتباط مستقیم گالری</p>
            <p className="flex items-center gap-2 font-bold">
              <Phone className="w-4 h-4 text-[#C9A24B]" />
              <span>{GOLD_CONFIG.brand.phone}</span>
            </p>
            <p className="text-[#F5EFE2]/70">اینستاگرام: {GOLD_CONFIG.brand.instagram}</p>
            <p className="text-[#2BA8A0] font-bold">{GOLD_CONFIG.brand.unionCode}</p>
          </div>
        </div>
      </footer>

      <GoldProductDrawer
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        liveBase18={live18}
      />
    </div>
  );
}
