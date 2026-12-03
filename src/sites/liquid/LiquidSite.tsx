import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  ArrowUpLeft,
  Compass,
  Droplets,
  Home,
  Info,
  Mail,
  MapPin,
  PhoneCall,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
} from "lucide-react";
import "./theme.css";
import { LIQUID_CONFIG, LiquidProduct } from "./config";
import {
  LiquidCartDrawer,
  LiquidProductDrawer,
  LiquidRefractionFilterSvg,
  LiquidRefractionLab,
} from "./components/LiquidInteractive";
import { CustomCursor } from "../../shared/motion/CustomCursor";
import { Reveal } from "../../shared/motion/MotionPrimitives";
import { Accordion, BackToArkaPill, RouteMeta, SafeImage, useRouteTransition } from "../../shared/components/UiPrimitives";
import { DemoContactPanel, DemoPageKey, normalizeDemoPage } from "../../shared/components/DemoSubpages";
import { formatToman, toFa } from "../../shared/utils/persian";
import { useLenisScroll } from "../../shared/motion/LenisProvider";

export default function LiquidSite() {
  const { page } = useParams<{ page?: string }>();
  const activePage: DemoPageKey = normalizeDemoPage(page);
  const go = useRouteTransition();
  const { scrollTo } = useLenisScroll();

  const [category, setCategory] = useState("همه");
  const [searchQuery, setSearchQuery] = useState("");
  const [finishes, setFinishes] = useState<Record<string, string>>({});
  const [detailProduct, setDetailProduct] = useState<LiquidProduct | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState<{ id: string; name: string; price: number }[]>([]);

  const visibleProducts = useMemo(() => {
    const q = searchQuery.trim();
    return LIQUID_CONFIG.products.filter((p) => {
      if (category !== "همه" && p.category !== category) return false;
      if (q && !p.name.includes(q) && !p.category.includes(q) && !p.material.includes(q)) return false;
      return true;
    });
  }, [category, searchQuery]);

  const navigatePage = (next: DemoPageKey, anchor?: string) => {
    const target = next === "home" ? "/liquid" : `/liquid/${next}`;
    go(target);
    window.setTimeout(() => {
      if (anchor) scrollTo(anchor, -90);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }, 60);
  };

  const addToBag = (label: string, price: number) => {
    setBag((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, name: label, price }]);
    setBagOpen(true);
  };

  const navLinks: { key: DemoPageKey; label: string; shortLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { key: "home", label: "خانه", shortLabel: "خانه", icon: Home },
    { key: "shop", label: "فروشگاه گلس", shortLabel: "فروشگاه", icon: Store },
    { key: "about", label: "درباره استودیو", shortLabel: "درباره", icon: Info },
    { key: "contact", label: "تماس با ما", shortLabel: "تماس", icon: Mail },
  ];

  const metaByPage: Record<DemoPageKey, { title: string; desc: string }> = {
    home: {
      title: `${LIQUID_CONFIG.brand.name} | ${LIQUID_CONFIG.brand.tagline}`,
      desc: LIQUID_CONFIG.brand.description,
    },
    shop: {
      title: `فروشگاه اشیای شیشه مایع و آکوستیک شفاف | ${LIQUID_CONFIG.brand.name}`,
      desc: "خرید آنلاین اسپیکرهای شفاف، چراغ‌های بوروسیلیکات و پایه‌های شارژ اپتیکی با بیمه شکستگی.",
    },
    about: {
      title: `درباره استودیو اپتیک و متریال | ${LIQUID_CONFIG.brand.name}`,
      desc: "فلسفه طراحی شیشه مایع، شکست نور واقعی و ساخت CNC میلی‌متری در آرکا گلس.",
    },
    contact: {
      title: `تماس و بازدید گالری حضوری | ${LIQUID_CONFIG.brand.name}`,
      desc: `آدرس گالری و مشاوره سفارش اختصاصی ${LIQUID_CONFIG.brand.name}: ${LIQUID_CONFIG.brand.address}`,
    },
  };

  const renderProductCard = (p: LiquidProduct) => {
    const activeFinish = finishes[p.id] || p.finishes[0]?.name || "";
    const discountPct = p.oldPrice > p.price ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;

    return (
      <article
        key={p.id}
        className="liquid-glass-panel rounded-[26px] overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
      >
        <div>
          <button
            type="button"
            onClick={() => setDetailProduct(p)}
            className="block w-full aspect-[4/3] overflow-hidden relative bg-[#0A1B2E]"
          >
            <SafeImage src={p.image} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#08182B]/60 to-transparent" />
          </button>

          <div className="p-5 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#0284C7] gap-2">
              <span>{p.category}</span>
              <span className="font-mono-tech text-[#08182B]/65">{p.iorSpec}</span>
            </div>

            <h3
              onClick={() => setDetailProduct(p)}
              className="font-black text-base text-[#08182B] leading-snug cursor-pointer hover:text-[#0284C7] transition-colors"
            >
              {p.name}
            </h3>

            <p className="text-xs text-[#08182B]/70 leading-relaxed line-clamp-2">{p.summary}</p>

            {/* Interactive Finish Swatches */}
            <div className="flex items-center gap-2 pt-1">
              {p.finishes.map((fn) => (
                <button
                  key={fn.name}
                  type="button"
                  title={fn.name}
                  aria-label={fn.name}
                  onClick={() => setFinishes((prev) => ({ ...prev, [p.id]: fn.name }))}
                  className={`w-4 h-4 rounded-full border transition-transform ${
                    activeFinish === fn.name
                      ? "border-[#08182B] ring-2 ring-[#0284C7]/40 scale-110"
                      : "border-[#08182B]/25"
                  }`}
                  style={{ backgroundColor: fn.hex }}
                />
              ))}
              <span className="text-[11px] text-[#08182B]/65 truncate">{activeFinish}</span>
            </div>
          </div>
        </div>

        <div className="px-5 py-4 border-t border-white/60 bg-white/40 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              {p.oldPrice > p.price ? (
                <span className="text-[11px] text-[#08182B]/45 line-through tabular-nums">
                  {formatToman(p.oldPrice)}
                </span>
              ) : null}
              {discountPct > 0 ? (
                <span className="text-[10px] font-black text-rose-700 tabular-nums">
                  -{toFa(discountPct)}٪
                </span>
              ) : null}
            </div>
            <strong className="font-black text-sm text-[#08182B] tabular-nums">
              {formatToman(p.price)}
            </strong>
          </div>
          <button
            type="button"
            onClick={() => addToBag(`${p.name} (${activeFinish})`, p.price)}
            className="px-4 py-2 rounded-full bg-[#08182B] text-white text-xs font-bold hover:bg-[#0284C7] transition-colors shrink-0"
          >
            افزودن به سبد
          </button>
        </div>
      </article>
    );
  };

  return (
    <div className="liquid-theme liquid-ambient-caustics min-h-screen relative overflow-x-hidden pb-24 md:pb-0">
      <LiquidRefractionFilterSvg />
      <RouteMeta
        title={metaByPage[activePage].title}
        description={metaByPage[activePage].desc}
        schemaType="Store"
        schemaData={{
          telephone: LIQUID_CONFIG.brand.phone,
          address: LIQUID_CONFIG.brand.address,
        }}
      />
      <CustomCursor accentColor="#0284C7" />
      <BackToArkaPill className="bg-white/85 text-[#08182B] border-[#0284C7]/30" />

      {/* Decorative Refracting Ambient Light Caustic Fields */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="liquid-refract-lens absolute -top-24 right-[8%] w-[420px] h-[420px] rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="liquid-refract-lens absolute top-[38%] -left-24 w-[380px] h-[380px] rounded-full bg-sky-400/18 blur-3xl" />
        <div className="liquid-refract-lens absolute bottom-10 right-[25%] w-[360px] h-[360px] rounded-full bg-amber-300/15 blur-3xl" />
      </div>

      {/* DESKTOP FLOATING LIQUID GLASS HEADER (Hidden on Mobile so Mobile uses ONLY the Bottom Primary Liquid Glass Bar) */}
      <div className="hidden md:block sticky top-3 z-50 px-6 pointer-events-none">
        <header className="pointer-events-auto liquid-glass-panel max-w-[1260px] mx-auto rounded-full px-6 h-15 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => navigatePage("home")}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <Droplets className="w-5 h-5 text-[#0284C7]" />
            <span className="font-black text-base text-[#08182B]">{LIQUID_CONFIG.brand.name}</span>
            <span className="font-mono-tech text-[10px] tracking-widest text-[#0284C7]">LIQUID</span>
          </button>

          <nav className="flex items-center gap-1.5 text-xs font-bold">
            {navLinks.map((n) => {
              const active = activePage === n.key;
              return (
                <button
                  key={n.key}
                  type="button"
                  onClick={() => navigatePage(n.key)}
                  className={`px-4 py-2 rounded-full transition-all whitespace-nowrap ${
                    active
                      ? "bg-[#08182B] text-white shadow-sm"
                      : "text-[#08182B]/75 hover:text-[#08182B] hover:bg-white/60"
                  }`}
                >
                  {n.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="px-4 py-2 rounded-full bg-[#0284C7] text-white text-xs font-bold inline-flex items-center gap-2 hover:bg-[#08182B] transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="tabular-nums">سبد ({toFa(bag.length)})</span>
          </button>
        </header>
      </div>

      {/* COMPACT NON-STICKY MOBILE TOP BRAND LINE (zero sticky conflict with Bottom Primary Liquid Glass Dock) */}
      <div className="md:hidden relative z-10 px-4 pt-4 pb-1 flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigatePage("home")}
          className="inline-flex items-center gap-2 font-black text-sm text-[#08182B]"
        >
          <Droplets className="w-4 h-4 text-[#0284C7]" />
          <span>{LIQUID_CONFIG.brand.name}</span>
        </button>
        <span className="font-mono-tech text-[10px] font-bold text-[#0284C7]">OPTICAL GLASS</span>
      </div>

      {/* ==================== HOME SUB-PAGE ==================== */}
      {activePage === "home" ? (
        <main className="relative z-10 space-y-12 py-6 md:py-10">
          {/* REFRACTIVE LIQUID GLASS HERO STAGE */}
          <section className="max-w-[1320px] mx-auto px-4 md:px-10">
            <div className="relative rounded-[36px] overflow-hidden border border-white/80 min-h-[460px] lg:min-h-[540px] flex items-end lg:items-center p-5 sm:p-8 md:p-12">
              <img
                src={LIQUID_CONFIG.media.heroPrism}
                alt="اسپیکر آکوستیک و منشور شیشه مایع آرکا"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-[#071526]/82 via-[#071526]/42 to-transparent" />

              {/* Floating Optical Liquid Glass Hero Panel */}
              <div className="relative z-10 max-w-xl liquid-glass-panel rounded-[30px] p-6 sm:p-9 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#0284C7]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{LIQUID_CONFIG.brand.latinMark}</span>
                  <span className="opacity-35">/</span>
                  <span className="font-mono-tech text-[#08182B]/70">IOR 1.52 · BOROSILICATE</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black leading-[1.12] text-[#08182B] text-balance">
                  {LIQUID_CONFIG.brand.tagline}
                </h1>

                <p className="text-xs sm:text-sm text-[#08182B]/80 leading-relaxed">
                  {LIQUID_CONFIG.brand.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => navigatePage("shop")}
                    className="px-6 py-3 rounded-full bg-[#08182B] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 hover:bg-[#0284C7] transition-colors"
                  >
                    <span>ورود به فروشگاه گلس</span>
                    <ArrowUpLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo("#liquid-lab", -90)}
                    className="px-5 py-3 rounded-full bg-white/80 text-[#08182B] border border-[#08182B]/15 text-xs sm:text-sm font-bold hover:bg-white transition-colors"
                  >
                    شبیه‌ساز شکست نور
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* FEATURED LIQUID OBJECTS GRID */}
          <section className="max-w-[1320px] mx-auto px-4 md:px-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#0284C7]">کالکشن پرچم‌دار ۱۴۰۵</p>
                <h2 className="text-2xl md:text-3xl font-black text-[#08182B] mt-1">
                  آثار آکوستیک و نورپردازی شفاف
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigatePage("shop")}
                className="px-5 py-2.5 rounded-full liquid-glass-panel text-xs font-bold text-[#08182B] inline-flex items-center gap-1.5 self-start sm:self-auto"
              >
                <span>مشاهده کل کالکشن</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {LIQUID_CONFIG.products.slice(0, 6).map((p) => renderProductCard(p))}
            </div>
          </section>

          {/* INTERACTIVE REFRACTION LAB */}
          <section id="liquid-lab" className="max-w-[1320px] mx-auto px-4 md:px-10">
            <LiquidRefractionLab onSelectRecommended={(p) => setDetailProduct(p)} />
          </section>

          {/* OPTICAL PILLARS BAND */}
          <section className="max-w-[1320px] mx-auto px-4 md:px-10">
            <div className="grid md:grid-cols-3 gap-5">
              {LIQUID_CONFIG.opticalPillars.map((pil, idx) => (
                <Reveal key={pil.num} delay={idx * 0.06}>
                  <div className="liquid-glass-dark text-white rounded-[28px] p-6 space-y-3 h-full">
                    <div className="flex items-center justify-between text-xs font-bold text-cyan-300">
                      <span>{pil.num}</span>
                      <span className="font-mono-tech">{pil.metric}</span>
                    </div>
                    <h3 className="text-lg font-black">{pil.title}</h3>
                    <p className="text-xs text-sky-100/80 leading-relaxed">{pil.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* FAQ SECTION */}
          <section className="max-w-3xl mx-auto px-4 md:px-10">
            <h2 className="text-2xl md:text-3xl font-black text-[#08182B] mb-5">پرسش‌های پرتکرار متریال گلس</h2>
            <Accordion
              items={LIQUID_CONFIG.faqs}
              borderClass="border-white/75"
              itemBgClass="liquid-glass-panel"
            />
          </section>
        </main>
      ) : null}

      {/* ==================== SHOP SUB-PAGE ==================== */}
      {activePage === "shop" ? (
        <main className="relative z-10 max-w-[1320px] mx-auto px-4 md:px-10 py-6 md:py-10 space-y-8">
          <div className="liquid-glass-panel rounded-[30px] p-6 md:p-8 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-[#0284C7]">فروشگاه اختصاصی {LIQUID_CONFIG.brand.name}</p>
                <h1 className="text-2xl md:text-4xl font-black text-[#08182B]">کاتالوگ سخت‌افزار و اشیای شیشه مایع</h1>
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 text-[#0284C7] absolute right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجو در محصولات گلس..."
                  className="w-full h-10 pr-10 pl-4 rounded-full bg-white/80 border border-white text-xs text-[#08182B] focus:outline-none focus:border-[#0284C7]"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {LIQUID_CONFIG.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                    category === cat
                      ? "bg-[#08182B] text-white"
                      : "bg-white/70 text-[#08182B] hover:bg-white border border-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProducts.map((p) => renderProductCard(p))}
          </div>
        </main>
      ) : null}

      {/* ==================== ABOUT SUB-PAGE ==================== */}
      {activePage === "about" ? (
        <main className="relative z-10 max-w-[1320px] mx-auto px-4 md:px-10 py-6 md:py-10 space-y-10">
          <div className="liquid-glass-panel rounded-[32px] p-6 md:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold text-[#0284C7] inline-flex items-center gap-1.5">
                <Compass className="w-4 h-4" />
                <span>فلسفه مهندسی و زیبایی‌شناسی اپتیکی</span>
              </p>
              <h1 className="text-3xl md:text-5xl font-black text-[#08182B] leading-tight">
                ساخت اشیایی که نور را پنهان نمی‌کنند، هدایت می‌کنند
              </h1>
              <p className="text-sm text-[#08182B]/80 leading-relaxed">
                در {LIQUID_CONFIG.brand.name}، هر اسپیکر، چراغ و استند شارژ از ترکیب شیشه بوروسیلیکات کم‌آهن و آلومینیوم تراش‌خورده ساخته می‌شود تا شفافیت، آکوستیک دقیق و شکست زنده نور روی میز کار شما جاری شود.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 text-xs pt-2">
                <div className="p-4 rounded-2xl bg-white/75 border border-white space-y-1">
                  <ShieldCheck className="w-5 h-5 text-[#0284C7]" />
                  <p className="font-black">بیمه شکستگی ارسال سراسری</p>
                  <p className="text-[#08182B]/70">تعویض فوری در صورت کوچک‌ترین خط‌وخش حمل</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/75 border border-white space-y-1">
                  <Droplets className="w-5 h-5 text-[#0284C7]" />
                  <p className="font-black">تست کالیبراسیون اپتیک</p>
                  <p className="text-[#08182B]/70">کنترل صیقل ۱۶ مرحله‌ای پیش از بسته‌بندی</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] rounded-[24px] overflow-hidden border border-white">
                <SafeImage src={LIQUID_CONFIG.media.flutedLamp} alt="چراغ موج‌دار اپتیکی" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[3/4] rounded-[24px] overflow-hidden border border-white mt-6">
                <SafeImage src={LIQUID_CONFIG.media.opticalDock} alt="پایه شارژ شیشه مایع" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <LiquidRefractionLab onSelectRecommended={(p) => setDetailProduct(p)} />
        </main>
      ) : null}

      {/* ==================== CONTACT SUB-PAGE ==================== */}
      {activePage === "contact" ? (
        <main className="relative z-10 max-w-[1320px] mx-auto px-4 md:px-10 py-6 md:py-10 space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-bold text-[#0284C7]">گالری حضوری و سفارش اختصاصی</p>
            <h1 className="text-3xl md:text-4xl font-black text-[#08182B]">تماس با {LIQUID_CONFIG.brand.name}</h1>
          </div>

          <DemoContactPanel
            brandName={LIQUID_CONFIG.brand.name}
            phone={LIQUID_CONFIG.brand.phone}
            address={LIQUID_CONFIG.brand.address}
            hours={LIQUID_CONFIG.brand.hours}
            email={LIQUID_CONFIG.brand.email}
            instagram={LIQUID_CONFIG.brand.instagram}
            topics={[
              "تست حضوری اسپیکر و چراغ کاستیک",
              "سفارش سازمانی یا هدایای گالری",
              "پیگیری ارسال بیمه‌شده",
              "پشتیبانی و گارانتی قطعات",
            ]}
            theme={{
              surfaceClass: "liquid-glass-panel rounded-[30px]",
              inputClass: "rounded-2xl bg-white/80 border border-white focus:border-[#0284C7] text-[#08182B]",
              buttonClass: "rounded-full bg-[#08182B] text-white hover:bg-[#0284C7] transition-colors",
              accentTextClass: "text-[#0284C7]",
              mutedTextClass: "text-[#08182B]/75",
            }}
          />
        </main>
      ) : null}

      {/* GLASS OBSIDIAN FOOTER */}
      <footer className="relative z-10 max-w-[1320px] mx-auto px-4 md:px-10 pb-8 pt-6">
        <div className="liquid-glass-dark text-white rounded-[32px] p-7 md:p-10 grid md:grid-cols-12 gap-8 text-xs">
          <div className="md:col-span-5 space-y-2.5">
            <p className="font-black text-xl inline-flex items-center gap-2">
              <Droplets className="w-5 h-5 text-cyan-300" />
              <span>{LIQUID_CONFIG.brand.name}</span>
            </p>
            <p className="text-sky-100/75 leading-relaxed">{LIQUID_CONFIG.brand.description}</p>
            <p className="text-sky-100/80 flex items-start gap-2 pt-1">
              <MapPin className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
              <span>{LIQUID_CONFIG.brand.address}</span>
            </p>
          </div>

          <div className="md:col-span-3 space-y-2">
            <p className="font-bold text-cyan-300">صفحات فروشگاه</p>
            <div className="flex flex-col items-start gap-1.5">
              {navLinks.map((n) => (
                <button
                  key={n.key}
                  type="button"
                  onClick={() => navigatePage(n.key)}
                  className="text-sky-100/80 hover:text-white transition-colors"
                >
                  {n.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-4 space-y-2">
            <p className="font-bold text-cyan-300">ارتباط با گالری</p>
            <p className="inline-flex items-center gap-2 font-bold">
              <PhoneCall className="w-4 h-4 text-cyan-300" />
              <span>{LIQUID_CONFIG.brand.phone}</span>
            </p>
            <p className="text-sky-100/75">{LIQUID_CONFIG.brand.hours}</p>
            <p className="font-mono-tech text-cyan-200/85">{LIQUID_CONFIG.brand.instagram}</p>
          </div>
        </div>
      </footer>

      {/* PRIMARY MOBILE BOTTOM LIQUID GLASS NAVIGATION BAR (Fixed Primary Mobile Nav, <= 8% viewport height) */}
      <nav
        aria-label="منوی پایین لیکویید گلس موبایل"
        className="md:hidden fixed bottom-3 inset-x-3 z-[9000] liquid-mobile-dock rounded-[28px] px-2 py-1.5 flex items-center justify-around gap-1"
      >
        {navLinks.map((n) => {
          const Icon = n.icon;
          const active = activePage === n.key;
          return (
            <button
              key={n.key}
              type="button"
              onClick={() => navigatePage(n.key)}
              className={`flex-1 py-1.5 px-1 rounded-[20px] flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-all ${
                active
                  ? "bg-[#08182B] text-white shadow-sm"
                  : "text-[#08182B]/80"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{n.shortLabel}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setBagOpen(true)}
          className="flex-1 py-1.5 px-1 rounded-[20px] bg-[#0284C7] text-white flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold"
        >
          <ShoppingBag className="w-4 h-4" />
          <span className="tabular-nums">سبد ({toFa(bag.length)})</span>
        </button>
      </nav>

      <LiquidProductDrawer
        product={detailProduct}
        selectedFinish={detailProduct ? finishes[detailProduct.id] : undefined}
        onSelectFinish={(id, fn) => setFinishes((prev) => ({ ...prev, [id]: fn }))}
        onClose={() => setDetailProduct(null)}
        onAddToBag={addToBag}
      />

      <LiquidCartDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bag}
        onRemove={(id) => setBag((prev) => prev.filter((i) => i.id !== id))}
        onClear={() => setBag([])}
      />
    </div>
  );
}
