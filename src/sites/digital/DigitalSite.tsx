import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  ChevronDown,
  ChevronLeft,
  CreditCard,
  Flame,
  Instagram,
  Menu,
  Percent,
  PhoneCall,
  Search,
  ShieldCheck,
  ShoppingCart,
  Store,
  Truck,
  User,
} from "lucide-react";
import "./theme.css";
import { DIGITAL_CONFIG } from "./config";
import {
  DigitalCartDrawer,
  DigitalConfigurator,
  DigitalProduct,
  DigitalProductDetailDrawer,
} from "./components/DigitalInteractive";
import { BackToArkaPill, Drawer, RouteMeta, SafeImage, useRouteTransition } from "../../shared/components/UiPrimitives";
import { DemoContactPanel, DemoPageKey, normalizeDemoPage } from "../../shared/components/DemoSubpages";
import { formatToman, toFa } from "../../shared/utils/persian";
import { useLenisScroll } from "../../shared/motion/LenisProvider";

function DigitalRetailCard({
  product,
  showLaptopSpecs = false,
  onOpen,
}: {
  product: DigitalProduct;
  showLaptopSpecs?: boolean;
  onOpen: (p: DigitalProduct) => void;
}) {
  const discountPct =
    product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;

  return (
    <article
      onClick={() => onOpen(product)}
      className="bg-white rounded-xl border border-slate-200/80 hover:border-blue-500/60 transition-all p-3.5 flex flex-col justify-between cursor-pointer relative min-w-[215px] sm:min-w-[230px]"
    >
      {discountPct > 0 && !showLaptopSpecs ? (
        <span className="absolute top-3 left-3 z-10 px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-black tabular-nums">
          {toFa(discountPct)}٪
        </span>
      ) : null}

      <div>
        <div className="w-full aspect-[4/3] rounded-lg bg-[#F5F7FA] overflow-hidden mb-3">
          <SafeImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        <h3 className="text-xs font-bold text-slate-900 leading-relaxed line-clamp-2 min-h-[2.4rem]">
          {product.name}
        </h3>

        {showLaptopSpecs ? (
          <div className="mt-3 space-y-1 text-[11px] border-t border-slate-100 pt-2.5">
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">پردازنده</span>
              <span className="font-bold text-slate-700 truncate">{product.specs.cpu}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">گرافیک</span>
              <span className="font-bold text-slate-700 truncate">{product.specs.gpu}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">رم</span>
              <span className="font-bold text-slate-700 truncate">{product.specs.ram}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-400">حافظه</span>
              <span className="font-bold text-slate-700 truncate">{product.specs.storage}</span>
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-end justify-between gap-2">
        {discountPct > 0 ? (
          <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-black tabular-nums shrink-0">
            {toFa(discountPct)}٪
          </span>
        ) : (
          <span className="text-[10px] text-blue-600 font-bold">{product.brand}</span>
        )}
        <div className="text-left">
          {product.oldPrice > product.price ? (
            <span className="text-[10px] text-slate-400 line-through tabular-nums block leading-none mb-0.5">
              {formatToman(product.oldPrice)}
            </span>
          ) : null}
          <span className="text-xs font-black text-slate-900 tabular-nums">
            {formatToman(product.price)}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function DigitalSite() {
  const { page } = useParams<{ page?: string }>();
  const activePage: DemoPageKey = normalizeDemoPage(page);
  const go = useRouteTransition();
  const { scrollTo } = useLenisScroll();
  const [heroIdx, setHeroIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [catFilter, setCatFilter] = useState("همه محصولات");
  const [useCaseFilter, setUseCaseFilter] = useState("");
  const [showFullSeoText, setShowFullSeoText] = useState(false);

  const [detailProduct, setDetailProduct] = useState<DigitalProduct | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [cart, setCart] = useState<{ id: string; name: string; price: number }[]>([]);

  const activeSlide = DIGITAL_CONFIG.heroSlides[heroIdx] || DIGITAL_CONFIG.heroSlides[0];

  const hotProducts = useMemo(
    () => DIGITAL_CONFIG.products.filter((p) => p.isHot),
    []
  );
  const mobileProducts = useMemo(
    () => DIGITAL_CONFIG.products.filter((p) => p.category === "موبایل" || p.category === "هدفون و صدا"),
    []
  );
  const laptopProducts = useMemo(
    () => DIGITAL_CONFIG.products.filter((p) => p.category === "لپ‌تاپ و تبلت"),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim();
    return DIGITAL_CONFIG.products.filter((p) => {
      if (catFilter !== "همه محصولات" && p.category !== catFilter) return false;
      if (useCaseFilter && p.useCase !== useCaseFilter) return false;
      if (q && !p.name.includes(q) && !p.brand.includes(q) && !p.category.includes(q)) return false;
      return true;
    });
  }, [catFilter, searchQuery, useCaseFilter]);

  const addToCart = (name: string, price: number) => {
    setCart((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, name, price }]);
    setCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const navigatePage = (next: DemoPageKey, anchor?: string) => {
    const target = next === "home" ? "/digital" : `/digital/${next}`;
    go(target);
    window.setTimeout(() => {
      if (anchor) scrollTo(anchor, -105);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }, 60);
  };

  const navLinks: { key: DemoPageKey; label: string }[] = [
    { key: "home", label: "خانه" },
    { key: "shop", label: "فروشگاه دیجیتال" },
    { key: "about", label: "درباره آرکا مال" },
    { key: "contact", label: "تماس و شعب" },
  ];

  const metaByPage: Record<DemoPageKey, { title: string; desc: string }> = {
    home: {
      title: `${DIGITAL_CONFIG.brand.fullName} | ${DIGITAL_CONFIG.brand.tagline}`,
      desc: DIGITAL_CONFIG.brand.description,
    },
    shop: {
      title: `فروشگاه لپ‌تاپ، موبایل و اقساط | ${DIGITAL_CONFIG.brand.fullName}`,
      desc: "خرید آنلاین گوشی پرچم‌دار، لپ‌تاپ مهندسی و گجت با گارانتی ۱۸ ماهه و محاسبه اقساط.",
    },
    about: {
      title: `درباره آرکا مال و ضمانت اصالت | ${DIGITAL_CONFIG.brand.fullName}`,
      desc: "آشنایی با استانداردهای رجیستری قانونی همتا، خدمات پس از فروش و پاساژ فناوری آرکا.",
    },
    contact: {
      title: `تماس و پشتیبانی فروش اقساطی | ${DIGITAL_CONFIG.brand.fullName}`,
      desc: `شماره پشتیبانی و نشانی شعبه حضوری ${DIGITAL_CONFIG.brand.fullName}: ${DIGITAL_CONFIG.brand.address}`,
    },
  };

  return (
    <div className="digital-theme min-h-screen relative overflow-x-hidden">
      <RouteMeta
        title={metaByPage[activePage].title}
        description={metaByPage[activePage].desc}
        schemaType="Store"
        schemaData={{
          telephone: DIGITAL_CONFIG.brand.phone,
          address: DIGITAL_CONFIG.brand.address,
        }}
      />
      <BackToArkaPill className="bg-white text-slate-900 border-slate-300 shadow-md" />

      {/* TOP PROMO BAR (Strictly matching IT Mall screenshot - ZERO floating assistant button!) */}
      <div className="bg-gradient-to-l from-[#0A34A8] to-[#1E63F5] text-white py-2 px-4 text-xs flex items-center justify-center">
        <button
          type="button"
          onClick={() => navigatePage("home", "#digital-config")}
          className="px-4 py-1 rounded-full bg-white text-[#1653E0] font-black text-[11px] inline-flex items-center gap-1.5 hover:bg-blue-50 transition-colors"
        >
          <span>دریافت اعتبار اقساطی</span>
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 2-ROW MARKETPLACE HEADER */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-2xs">
        <div className="max-w-[1380px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
          <button type="button" onClick={() => navigatePage("home")} className="flex items-center gap-2 whitespace-nowrap shrink-0">
            <span className="w-8 h-8 rounded-lg bg-[#1653E0] text-white font-black text-xs flex items-center justify-center">
              IT
            </span>
            <span className="font-black text-lg text-[#0C1F4A]">{DIGITAL_CONFIG.brand.name}</span>
          </button>

          {/* Center Search Input */}
          <div className="flex-1 max-w-xl hidden sm:block">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value.trim()) scrollTo("#digital-selected", -105);
                }}
                placeholder="جستجوی کالا، برند یا مدل..."
                className="w-full h-10 pr-10 pl-4 rounded-xl bg-[#F3F5F9] border border-transparent focus:border-blue-500 focus:bg-white text-xs text-slate-900 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setAuthOpen(true)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 hover:border-blue-600 whitespace-nowrap"
            >
              <User className="w-4 h-4 text-[#1653E0]" />
              <span>ورود | ثبت‌نام</span>
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="سبد خرید"
              className="relative px-3.5 py-2 rounded-xl bg-[#F3F5F9] hover:bg-blue-50 text-slate-900 text-xs font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <ShoppingCart className="w-4 h-4 text-[#1653E0]" />
              <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-black tabular-nums">
                {toFa(cart.length)}
              </span>
            </button>
          </div>
        </div>

        {/* Nav Links Row */}
        <nav className="border-t border-slate-100 bg-white">
          <div className="max-w-[1380px] mx-auto px-4 md:px-8 h-10 flex items-center gap-6 text-xs font-bold text-slate-600 overflow-x-auto digital-scroll-row">
            {navLinks.map((n) => (
              <button
                key={n.key}
                type="button"
                onClick={() => navigatePage(n.key)}
                className={`whitespace-nowrap shrink-0 ${
                  activePage === n.key ? "text-[#1653E0] font-black" : "hover:text-[#1653E0]"
                }`}
              >
                {n.label}
              </button>
            ))}
            <span aria-hidden="true" className="text-slate-300">|</span>
            <button
              type="button"
              onClick={() => navigatePage("home", "#digital-hot")}
              className="hover:text-[#1653E0] whitespace-nowrap shrink-0"
            >
              پرفروش‌ترین‌های هفته
            </button>
            <button
              type="button"
              onClick={() => navigatePage("home", "#digital-config")}
              className="hover:text-[#1653E0] whitespace-nowrap shrink-0"
            >
              محاسبه اقساط
            </button>
          </div>
        </nav>
      </header>

      {activePage === "home" ? (
      <main className="max-w-[1380px] mx-auto px-4 md:px-8 py-6 space-y-8">
        {/* ROYAL BLUE HERO SPLIT CAROUSEL */}
        <section className="relative rounded-2xl overflow-hidden bg-gradient-to-l from-[#0A34A8] via-[#1653E0] to-[#2B70FA] text-white">
          <div className="grid md:grid-cols-12 items-center min-h-[260px] md:min-h-[340px]">
            <div className="md:col-span-6 p-7 md:p-12 space-y-4">
              <p className="text-xs font-bold text-blue-100">{activeSlide.kicker}</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight text-balance">
                {activeSlide.title}
              </h1>
              <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed max-w-md">
                {activeSlide.subtitle}
              </p>
              <button
                type="button"
                onClick={() => scrollTo("#digital-config", -105)}
                className="px-6 py-2.5 rounded-xl bg-white text-[#1653E0] font-black text-xs md:text-sm hover:bg-blue-50 transition-colors inline-flex items-center gap-2"
              >
                <span>{activeSlide.cta}</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            <div className="md:col-span-6 h-56 md:h-[340px] p-4">
              <div className="w-full h-full rounded-xl overflow-hidden bg-white">
                <SafeImage
                  src={activeSlide.image}
                  alt={activeSlide.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
            {DIGITAL_CONFIG.heroSlides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`اسلاید ${toFa(idx + 1)}`}
                onClick={() => setHeroIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === heroIdx ? "w-5 bg-white" : "w-2 bg-white/45"
                }`}
              />
            ))}
          </div>
        </section>

        {/* HOT DEALS HORIZONTAL SHELF (تخفیف‌های داغ دیجیتال) */}
        <section id="digital-hot" className="rounded-2xl bg-white border border-slate-200 p-4 md:p-5">
          <div className="flex items-stretch gap-4 overflow-x-auto digital-scroll-row pb-1">
            {/* Royal Blue Bordered Promo Card */}
            <div className="w-[170px] sm:w-[190px] shrink-0 rounded-xl border-2 border-[#1653E0]/25 bg-blue-50/50 p-5 flex flex-col items-center justify-between text-center">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#1653E0] text-white mx-auto flex items-center justify-center">
                  <Percent className="w-6 h-6" />
                </div>
                <p className="text-sm font-black text-[#0C1F4A] leading-snug">تخفیف‌های داغ آی‌تی</p>
                <span className="inline-block px-2.5 py-1 rounded-full bg-[#1653E0] text-white text-[10px] font-bold">
                  ۶ کالای پرتخفیف
                </span>
              </div>
              <button
                type="button"
                onClick={() => scrollTo("#digital-selected", -105)}
                className="text-xs font-bold text-[#1653E0] inline-flex items-center gap-1 hover:underline"
              >
                <span>مشاهده همه</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>

            {hotProducts.map((p) => (
              <DigitalRetailCard key={p.id} product={p} onOpen={setDetailProduct} />
            ))}
          </div>
        </section>

        {/* VISUAL CATEGORY TILES STRIP */}
        <section id="digital-cats" className="grid grid-cols-4 lg:grid-cols-8 gap-3">
          {DIGITAL_CONFIG.categoryTiles.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => {
                setCatFilter(tile.filterCat);
                setUseCaseFilter("");
                scrollTo("#digital-selected", -105);
              }}
              className="group bg-white rounded-xl border border-slate-200 hover:border-[#1653E0] p-3 text-center transition-all flex flex-col items-center gap-2"
            >
              <div className="w-full aspect-square rounded-lg bg-[#F5F7FA] overflow-hidden">
                <SafeImage
                  src={tile.image}
                  alt={tile.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <span className="text-[11px] font-bold text-slate-800">{tile.title}</span>
            </button>
          ))}
        </section>

        {/* MOBILES & AUDIO ROW */}
        <section id="digital-mobiles" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm md:text-base font-black text-[#0C1F4A] inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1653E0]" />
              <span>گوشی و صوتی‌های آرکا</span>
            </h2>
            <button
              type="button"
              onClick={() => {
                setCatFilter("موبایل");
                scrollTo("#digital-selected", -105);
              }}
              className="text-xs font-bold text-[#1653E0] inline-flex items-center gap-1"
            >
              <span>مشاهده همه</span>
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-stretch gap-4 overflow-x-auto digital-scroll-row pb-1">
            {mobileProducts.map((p) => (
              <DigitalRetailCard key={p.id} product={p} onOpen={setDetailProduct} />
            ))}
          </div>
        </section>

        {/* 2-COLUMN TECH DUO BANNERS (Matching IT Mall Audio + Workstation Banners) */}
        <section className="grid md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-[#EEF2F7] border border-slate-200 p-6 grid grid-cols-12 items-center gap-4">
            <div className="col-span-6 space-y-2.5">
              <p className="text-xs font-bold text-[#1653E0]">حذف نویز حرفه‌ای</p>
              <h3 className="text-lg font-black text-slate-900 leading-snug">
                ترکیب خلاقیت و قدرت در یک هدفون
              </h3>
              <button
                type="button"
                onClick={() => {
                  setCatFilter("هدفون و صدا");
                  scrollTo("#digital-selected", -105);
                }}
                className="px-4 py-2 rounded-lg bg-[#1653E0] text-white text-xs font-bold inline-flex items-center gap-1"
              >
                <span>مشاهده و خرید</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="col-span-6 h-40 rounded-xl overflow-hidden bg-white">
              <SafeImage src={DIGITAL_CONFIG.media.audioPearl} alt="هدفون استودیویی" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="rounded-2xl bg-[#EAF1FF] border border-blue-200/70 p-6 grid grid-cols-12 items-center gap-4">
            <div className="col-span-6 space-y-2.5">
              <p className="text-xs font-bold text-[#0C1F4A]">پرفروش‌ترین گوشی‌ها</p>
              <h3 className="text-lg font-black text-[#0C1F4A] leading-snug">
                انتخاب حرفه‌ای‌ها برای هر روز
              </h3>
              <button
                type="button"
                onClick={() => {
                  setCatFilter("موبایل");
                  scrollTo("#digital-selected", -105);
                }}
                className="px-4 py-2 rounded-lg bg-[#0C1F4A] text-white text-xs font-bold inline-flex items-center gap-1"
              >
                <span>مشاهده و خرید</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="col-span-6 h-40 rounded-xl overflow-hidden bg-white">
              <SafeImage src={DIGITAL_CONFIG.media.heroFlagship} alt="پرچم‌داران موبایل" className="w-full h-full object-cover" />
            </div>
          </div>
        </section>

        {/* LAPTOP SPEC CARDS ROW (4-Line Key-Value Specs on each Card!) */}
        <section id="digital-laptops" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm md:text-base font-black text-[#0C1F4A] inline-flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#1653E0]" />
              <span>لپ‌تاپ‌های مهندسی، اداری و گیمینگ</span>
            </h2>
            <button
              type="button"
              onClick={() => {
                setCatFilter("لپ‌تاپ و تبلت");
                scrollTo("#digital-selected", -105);
              }}
              className="text-xs font-bold text-[#1653E0] inline-flex items-center gap-1"
            >
              <span>نمایش همه</span>
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {laptopProducts.map((p) => (
              <DigitalRetailCard key={p.id} product={p} showLaptopSpecs onOpen={setDetailProduct} />
            ))}
          </div>
        </section>

        {/* 3-COLUMN USE-CASE PROMO BANNERS (گیمرها · مهندسی · حسابدارها) */}
        <section className="grid md:grid-cols-3 gap-4">
          {[
            {
              key: "گیمرها",
              title: "لپ‌تاپ برای گیمرها",
              bg: "from-[#161B38] to-[#2B1F52]",
              img: DIGITAL_CONFIG.media.laptopStudio,
            },
            {
              key: "مهندسی",
              title: "لپ‌تاپ برای مهندسی",
              bg: "from-[#0C2D48] to-[#145DA0]",
              img: DIGITAL_CONFIG.media.heroDark,
            },
            {
              key: "حسابدارها",
              title: "لپ‌تاپ برای حسابدارها",
              bg: "from-[#0F2A44] to-[#1E56A0]",
              img: DIGITAL_CONFIG.media.watchCharger,
            },
          ].map((u) => (
            <button
              key={u.key}
              type="button"
              onClick={() => {
                setUseCaseFilter(u.key);
                setCatFilter("همه محصولات");
                scrollTo("#digital-selected", -105);
              }}
              className={`rounded-2xl bg-gradient-to-l ${u.bg} text-white p-5 grid grid-cols-12 items-center gap-3 text-right hover:opacity-95 transition-opacity`}
            >
              <div className="col-span-7 space-y-2">
                <h3 className="font-black text-base">{u.title}</h3>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white text-slate-900 text-[11px] font-bold">
                  <span>مشاهده</span>
                  <ChevronLeft className="w-3 h-3" />
                </span>
              </div>
              <div className="col-span-5 h-24 rounded-xl overflow-hidden bg-white">
                <SafeImage src={u.img} alt={u.title} className="w-full h-full object-cover" />
              </div>
            </button>
          ))}
        </section>

        {/* SELECTED PRODUCTS GRID WITH INTERACTIVE CATEGORY FILTER */}
        <section id="digital-selected" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm md:text-base font-black text-[#0C1F4A] inline-flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-500" />
              <span>
                محصولات منتخب
                {useCaseFilter ? ` · مناسب ${useCaseFilter}` : ""}
              </span>
            </h2>

            <div className="flex flex-wrap gap-2">
              {DIGITAL_CONFIG.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCatFilter(cat.title);
                    setUseCaseFilter("");
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                    catFilter === cat.title && !useCaseFilter
                      ? "bg-[#1653E0] text-white border-[#1653E0]"
                      : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredProducts.map((p) => (
              <DigitalRetailCard
                key={p.id}
                product={p}
                showLaptopSpecs={p.category === "لپ‌تاپ و تبلت"}
                onOpen={setDetailProduct}
              />
            ))}
          </div>
        </section>

        {/* DARK PERFORMANCE BANNER (LOQ Studio Style) */}
        <section className="rounded-2xl overflow-hidden bg-[#0E131D] text-white grid md:grid-cols-12 items-center">
          <div className="md:col-span-6 p-7 md:p-10 space-y-2">
            <p className="text-sm font-bold text-slate-300">سرعت را تجربه کنید</p>
            <h2 className="font-mono-tech text-3xl md:text-5xl font-black tracking-tight">ARKA LOQ</h2>
            <p className="text-xs text-slate-400">سری تخصصی پردازش گرافیکی و گیمینگ نسل جدید</p>
          </div>
          <div className="md:col-span-6 h-48 md:h-60">
            <SafeImage src={DIGITAL_CONFIG.media.heroDark} alt="سری لپ‌تاپ‌های پرسرعت آرکا" className="w-full h-full object-cover" />
          </div>
        </section>

        {/* INSTALLMENT CONFIGURATOR */}
        <section id="digital-config">
          <DigitalConfigurator onAddConfigured={addToCart} />
        </section>

        {/* DIGITAL MAGAZINE ROW (مجله دیجیتال آرکا) */}
        <section id="digital-mag" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm md:text-base font-black text-[#0C1F4A]">مجله دیجیتال آرکا</h2>
            <span className="text-xs text-[#1653E0] font-bold">نکات تخصصی پیش از خرید</span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DIGITAL_CONFIG.articles.map((art) => (
              <article key={art.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between">
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                  <SafeImage src={art.image} alt={art.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-4 space-y-2">
                  <span className="inline-block px-2 py-0.5 rounded bg-blue-50 text-[#1653E0] text-[10px] font-bold">
                    {art.tag}
                  </span>
                  <h3 className="font-bold text-xs text-slate-900 leading-relaxed">{art.title}</h3>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                    <span>{art.readTime}</span>
                    <span>{art.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPANDABLE BUYING TEXT SECTION */}
        <section className="rounded-xl bg-white border border-slate-200 p-5 text-xs text-slate-600 leading-relaxed space-y-2">
          <h3 className="font-bold text-sm text-slate-900">خرید لوازم دیجیتال با ضمانت اصلی از فروشگاه آرکا</h3>
          <p className={showFullSeoText ? "" : "line-clamp-2"}>
            خرید آنلاین کالای دیجیتال یکی از کارهای چالش‌برانگیز است که نیاز به دقت بالایی دارد؛ پیش از خرید گوشی موبایل، لپ‌تاپ و تجهیزات جانبی باید به اصالت کالا، گارانتی ۱۸ ماهه شرکتی، کد رجیستری قانونی همتا و شفافیت قیمت توجه کنید. فروشگاه آرکا علاوه بر فروش نقدی با کمترین حاشیه سود، امکان خرید اقساطی آسان تا ۱۸ ماه را نیز فراهم کرده است.
          </p>
          <button
            type="button"
            onClick={() => setShowFullSeoText((v) => !v)}
            className="text-[#1653E0] font-bold inline-flex items-center gap-1"
          >
            <span>{showFullSeoText ? "نمایش کمتر" : "نمایش بیشتر"}</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showFullSeoText ? "rotate-180" : ""}`} />
          </button>
        </section>

        {/* 5 SERVICE TRUST BAR ABOVE FOOTER */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 py-4 text-xs">
          {[
            { icon: ShieldCheck, title: "ضمانت اصالت کالا", sub: "تضمین سلامت فیزیکی" },
            { icon: Truck, title: "ارسال فوری", sub: "در سریع‌ترین زمان" },
            { icon: CreditCard, title: "خرید قسطی", sub: "پرداخت در چند قسط" },
            { icon: Store, title: "فروشگاه حضوری", sub: "پاساژ فناوری آرکا" },
            { icon: PhoneCall, title: "مشاوره خرید", sub: "شنبه تا پنج‌شنبه" },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-xl border border-slate-200 p-3.5 flex items-center gap-3">
              <item.icon className="w-6 h-6 text-[#1653E0] shrink-0" />
              <div>
                <p className="font-black text-slate-900">{item.title}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{item.sub}</p>
              </div>
            </div>
          ))}
        </section>
      </main>
      ) : null}

      {activePage === "shop" ? (
        <main className="max-w-[1380px] mx-auto px-4 md:px-8 py-8 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-[#1653E0]">فروشگاه اختصاصی آرکا مال</p>
              <h1 className="text-2xl md:text-3xl font-black text-[#0C1F4A] mt-1">کاتالوگ گوشی، لپ‌تاپ و تجهیزات جانبی</h1>
            </div>
            <div className="flex flex-wrap gap-2">
              {DIGITAL_CONFIG.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCatFilter(cat.title);
                    setUseCaseFilter("");
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    catFilter === cat.title && !useCaseFilter
                      ? "bg-[#1653E0] text-white border-[#1653E0]"
                      : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredProducts.map((p) => (
              <DigitalRetailCard
                key={p.id}
                product={p}
                showLaptopSpecs={p.category === "لپ‌تاپ و تبلت"}
                onOpen={setDetailProduct}
              />
            ))}
          </div>
        </main>
      ) : null}

      {activePage === "about" ? (
        <main className="max-w-[1380px] mx-auto px-4 md:px-8 py-8 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-bold text-[#1653E0]">درباره {DIGITAL_CONFIG.brand.fullName}</p>
              <h1 className="text-2xl md:text-4xl font-black text-[#0C1F4A]">پلتفرم شفاف خرید تکنولوژی با ضمانت رجیستری و اقساط</h1>
              <p className="text-sm text-slate-600 leading-relaxed">{DIGITAL_CONFIG.brand.description}</p>
            </div>
            <div className="lg:col-span-6 h-64 rounded-2xl overflow-hidden bg-slate-100">
              <SafeImage src={DIGITAL_CONFIG.media.laptopStudio} alt="تجهیزات مهندسی آرکا مال" className="w-full h-full object-cover" />
            </div>
          </div>
          <DigitalConfigurator onAddConfigured={addToCart} />
        </main>
      ) : null}

      {activePage === "contact" ? (
        <main className="max-w-[1380px] mx-auto px-4 md:px-8 py-8 space-y-6">
          <div>
            <p className="text-xs font-bold text-[#1653E0]">پشتیبانی خرید نقدی و اقساطی</p>
            <h1 className="text-2xl md:text-3xl font-black text-[#0C1F4A] mt-1">تماس با فروشگاه دیجیتال آرکا</h1>
          </div>

          <DemoContactPanel
            brandName={DIGITAL_CONFIG.brand.fullName}
            phone={DIGITAL_CONFIG.brand.phone}
            address={DIGITAL_CONFIG.brand.address}
            hours={DIGITAL_CONFIG.brand.hours}
            instagram={DIGITAL_CONFIG.brand.instagram}
            topics={["استعلام خرید اقساطی تا ۱۸ ماه", "فروش عمده و سازمانی", "پیگیری کد رجیستری و گارانتی", "مشاوره انتخاب لپ‌تاپ مهندسی"]}
            theme={{
              surfaceClass: "bg-white rounded-2xl border border-slate-200",
              inputClass: "rounded-xl bg-[#F3F5F9] border border-slate-200 focus:border-[#1653E0] text-slate-900",
              buttonClass: "rounded-xl bg-[#1653E0] text-white hover:bg-[#0C1F4A] transition-colors",
              accentTextClass: "text-[#1653E0]",
              mutedTextClass: "text-slate-600",
            }}
          />
        </main>
      ) : null}

      {/* DEEP NAVY MARKETPLACE FOOTER (Matching IT Mall Screenshot) */}
      <footer className="bg-[#0C1F4A] text-slate-200 mt-4 pt-10 pb-8 px-4 md:px-8">
        <div className="max-w-[1380px] mx-auto space-y-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start text-xs">
            {/* Hotline Card on Right */}
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-lg bg-[#1653E0] text-white font-black text-sm flex items-center justify-center">
                  IT
                </span>
                <div>
                  <p className="font-black text-base text-white">{DIGITAL_CONFIG.brand.name}</p>
                  <p className="text-[11px] text-blue-200">خرید آنلاین کالای دیجیتال</p>
                </div>
              </div>

              <div className="rounded-xl bg-white/10 border border-white/15 p-4 flex items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-white">تماس با پشتیبانی</p>
                  <p className="text-[11px] text-blue-200 mt-0.5">{DIGITAL_CONFIG.brand.hours}</p>
                </div>
                <span className="px-3 py-1.5 rounded-lg bg-white text-[#0C1F4A] font-black tabular-nums">
                  {DIGITAL_CONFIG.brand.phone}
                </span>
              </div>

              <div className="rounded-xl bg-white/10 border border-white/15 px-4 py-2.5 flex items-center justify-between">
                <span>همراه ما باشید: {DIGITAL_CONFIG.brand.instagram}</span>
                <Instagram className="w-4 h-4 text-blue-300" />
              </div>
            </div>

            <div className="lg:col-span-2 space-y-2">
              <p className="font-bold text-white mb-2">لیست محصولات</p>
              <ul className="space-y-1.5 text-slate-300">
                <li>
                  <button type="button" onClick={() => { setCatFilter("موبایل"); navigatePage("shop"); }} className="hover:text-white">
                    قیمت گوشی موبایل
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => { setCatFilter("لپ‌تاپ و تبلت"); navigatePage("shop"); }} className="hover:text-white">
                    قیمت لپ‌تاپ مهندسی
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => { setCatFilter("هدفون و صدا"); navigatePage("shop"); }} className="hover:text-white">
                    هدفون و هندزفری
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-2">
              <p className="font-bold text-white mb-2">صفحات فروشگاه</p>
              <ul className="space-y-1.5 text-slate-300">
                {navLinks.map((n) => (
                  <li key={n.key}>
                    <button type="button" onClick={() => navigatePage(n.key)} className="hover:text-white">
                      {n.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-2">
              <p className="font-bold text-white mb-2">خدمات آرکا مال</p>
              <ul className="space-y-1.5 text-slate-300">
                <li>فروش عمده و سازمانی</li>
                <li>شعبه حضوری آرکا</li>
                <li>ضمانت رجیستری همتا</li>
              </ul>
            </div>

            <div className="lg:col-span-2 flex lg:justify-end">
              <div className="w-24 h-24 rounded-xl bg-white text-[#0C1F4A] p-2.5 flex flex-col items-center justify-center text-center">
                <ShieldCheck className="w-7 h-7 text-[#1653E0] mb-1" />
                <span className="text-[10px] font-black leading-tight">نماد اعتماد دیجیتال آرکا</span>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400">
            <span>تمامی حقوق محفوظ و متعلق به فروشگاه اینترنتی کالای دیجیتال آرکا است.</span>
            <span>{DIGITAL_CONFIG.brand.address}</span>
          </div>
        </div>
      </footer>

      <DigitalProductDetailDrawer
        product={detailProduct}
        onClose={() => setDetailProduct(null)}
        onAddToCart={addToCart}
      />

      <DigitalCartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onAddAccessory={addToCart}
        onRemoveItem={removeFromCart}
        onClear={() => setCart([])}
      />

      <Drawer
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        title="ورود یا ثبت‌نام در آرکا مال"
        className="bg-white text-slate-900"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setAuthOpen(false);
          }}
          className="space-y-4 py-4"
        >
          <p className="text-xs text-slate-600 leading-relaxed">
            برای مشاهده اعتبار اقساطی و پیگیری مرسوله، شماره موبایل خود را وارد کنید.
          </p>
          <input
            type="tel"
            required
            placeholder="۰۹۱۲۳۴۵۶۷۸۹"
            className="w-full h-11 px-4 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#1653E0]"
          />
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#1653E0] text-white font-bold text-sm"
          >
            ادامه و دریافت کد تایید
          </button>
        </form>
      </Drawer>
    </div>
  );
}
