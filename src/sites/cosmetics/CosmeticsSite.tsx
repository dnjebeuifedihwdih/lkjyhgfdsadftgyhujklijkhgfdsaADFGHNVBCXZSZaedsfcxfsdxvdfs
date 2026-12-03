import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Instagram,
  Menu,
  Percent,
  PhoneCall,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  User,
} from "lucide-react";
import "./theme.css";
import { COSMETICS_CONFIG } from "./config";
import {
  CosmeticProduct,
  CosmeticsBagDrawer,
  CosmeticsProductDrawer,
  SkinRoutineBuilder,
} from "./components/CosmeticsInteractive";
import { BackToArkaPill, Drawer, RouteMeta, SafeImage, useRouteTransition } from "../../shared/components/UiPrimitives";
import { DemoContactPanel, DemoPageKey, normalizeDemoPage } from "../../shared/components/DemoSubpages";
import { formatToman, toFa } from "../../shared/utils/persian";
import { useLenisScroll } from "../../shared/motion/LenisProvider";

function CosmeticCard({
  product,
  selectedShade,
  onSelectShade,
  onOpen,
  onQuickAdd,
}: {
  product: CosmeticProduct;
  selectedShade?: string;
  onSelectShade: (pid: string, shade: string) => void;
  onOpen: (p: CosmeticProduct) => void;
  onQuickAdd: (name: string, price: number) => void;
}) {
  const discountPct =
    product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;
  const activeShade =
    product.shades.length > 0 ? selectedShade || product.shades[0].name : "";

  return (
    <article className="bg-white rounded-xl border border-zinc-200/80 hover:border-zinc-300 transition-all p-3.5 flex flex-col justify-between min-w-[215px] sm:min-w-[230px]">
      <div>
        <button
          type="button"
          onClick={() => onOpen(product)}
          className="w-full aspect-[4/3] rounded-lg bg-[#F8F7F8] overflow-hidden block mb-3"
        >
          <SafeImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </button>

        <h3
          onClick={() => onOpen(product)}
          className="text-xs font-bold text-[#171416] leading-relaxed line-clamp-2 min-h-[2.4rem] cursor-pointer hover:text-[#9F1239]"
        >
          {product.name}
        </h3>

        {product.shades.length > 0 ? (
          <div className="mt-2 flex items-center gap-1.5">
            {product.shades.map((sh) => {
              const isPicked = activeShade === sh.name;
              return (
                <button
                  key={sh.name}
                  type="button"
                  title={sh.name}
                  aria-label={sh.name}
                  onClick={() => onSelectShade(product.id, sh.name)}
                  className={`w-3.5 h-3.5 rounded-full border ${
                    isPicked ? "border-zinc-900 ring-1 ring-offset-1 ring-zinc-900" : "border-black/20"
                  }`}
                  style={{ backgroundColor: sh.hex }}
                />
              );
            })}
            <span className="text-[10px] text-zinc-500 truncate">{activeShade}</span>
          </div>
        ) : (
          <p className="mt-2 text-[10px] text-zinc-500 truncate">{product.brand} · {product.volume}</p>
        )}
      </div>

      <div className="mt-3 pt-2.5 border-t border-zinc-100 space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1 text-zinc-600 font-bold tabular-nums">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            {toFa(product.rating)}
          </span>
          {discountPct > 0 ? (
            <span className="px-1.5 py-0.5 rounded bg-rose-600 text-white font-bold text-[10px] tabular-nums">
              {toFa(discountPct)}٪
            </span>
          ) : null}
        </div>

        <div className="flex items-center justify-between gap-2">
          <div>
            {product.oldPrice > product.price ? (
              <span className="text-[10px] text-zinc-400 line-through tabular-nums block leading-none mb-0.5">
                {formatToman(product.oldPrice)}
              </span>
            ) : null}
            <span className="text-xs font-black text-[#171416] tabular-nums">
              {formatToman(product.price)}
            </span>
          </div>
          <button
            type="button"
            aria-label={`افزودن ${product.name} به سبد`}
            onClick={() => {
              const label = activeShade ? `${product.name} (${activeShade})` : product.name;
              onQuickAdd(label, product.price);
            }}
            className="w-8 h-8 rounded-lg bg-[#F3EFF1] text-[#171416] hover:bg-[#9F1239] hover:text-white flex items-center justify-center transition-colors shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function CosmeticsSite() {
  const { page } = useParams<{ page?: string }>();
  const activePage: DemoPageKey = normalizeDemoPage(page);
  const go = useRouteTransition();
  const { scrollTo } = useLenisScroll();
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [activeCategory, setActiveCategory] = useState("همه");
  const [activeBrandFilter, setActiveBrandFilter] = useState("");
  const [selectedShades, setSelectedShades] = useState<Record<string, string>>({});
  const [detailProduct, setDetailProduct] = useState<CosmeticProduct | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [bag, setBag] = useState<{ id: string; name: string; price: number }[]>([]);

  const activeSlide = COSMETICS_CONFIG.heroSlides[heroSlideIdx] || COSMETICS_CONFIG.heroSlides[0];

  const amazingProducts = useMemo(
    () => COSMETICS_CONFIG.products.filter((p) => p.isAmazing),
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchText.trim();
    return COSMETICS_CONFIG.products.filter((p) => {
      if (activeCategory !== "همه" && p.category !== activeCategory) return false;
      if (activeBrandFilter && p.brand !== activeBrandFilter) return false;
      if (q && !p.name.includes(q) && !p.brand.includes(q) && !p.category.includes(q)) return false;
      return true;
    });
  }, [activeBrandFilter, activeCategory, searchText]);

  const skincareProducts = useMemo(
    () => COSMETICS_CONFIG.products.filter((p) => p.category === "مراقبت پوست"),
    []
  );
  const makeupProducts = useMemo(
    () => COSMETICS_CONFIG.products.filter((p) => p.category === "آرایش چهره"),
    []
  );
  const fragranceProducts = useMemo(
    () => COSMETICS_CONFIG.products.filter((p) => p.category === "عطر و بدن"),
    []
  );

  const bagTotal = bag.reduce((sum, item) => sum + item.price, 0);

  const addToBag = (name: string, price: number) => {
    setBag((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, name, price }]);
    setBagOpen(true);
  };

  const removeFromBag = (id: string) => {
    setBag((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSelectShade = (pid: string, shade: string) => {
    setSelectedShades((prev) => ({ ...prev, [pid]: shade }));
  };

  const navigatePage = (next: DemoPageKey, anchor?: string) => {
    const target = next === "home" ? "/cosmetics" : `/cosmetics/${next}`;
    go(target);
    window.setTimeout(() => {
      if (anchor) scrollTo(anchor, -110);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }, 60);
  };

  const navLinks: { key: DemoPageKey; label: string }[] = [
    { key: "home", label: "خانه" },
    { key: "shop", label: "فروشگاه آرایشی" },
    { key: "about", label: "درباره فروشگاه" },
    { key: "contact", label: "تماس با ما" },
  ];

  const metaByPage: Record<DemoPageKey, { title: string; desc: string }> = {
    home: {
      title: `${COSMETICS_CONFIG.brand.fullName} | ${COSMETICS_CONFIG.brand.tagline}`,
      desc: COSMETICS_CONFIG.brand.description,
    },
    shop: {
      title: `فروشگاه لوازم آرایشی، مراقبت پوست و عطر | ${COSMETICS_CONFIG.brand.fullName}`,
      desc: "خرید آنلاین رژلب مخملی، سرم پوستی اصل و عطرهای امضا با انتخاب شید رنگ زنده.",
    },
    about: {
      title: `درباره آرکا بیوتی استور و اصالت برندها | ${COSMETICS_CONFIG.brand.fullName}`,
      desc: "آشنایی با تضمین اصالت محصولات وارداتی، روتین‌های تخصصی پوست و داستان برند.",
    },
    contact: {
      title: `تماس و مشاوره انتخاب شید رنگ | ${COSMETICS_CONFIG.brand.fullName}`,
      desc: `پشتیبانی تلفنی و نشانی بوتیک حضوری ${COSMETICS_CONFIG.brand.fullName}: ${COSMETICS_CONFIG.brand.address}`,
    },
  };

  return (
    <div className="cosmetics-theme min-h-screen relative overflow-x-hidden">
      <RouteMeta
        title={metaByPage[activePage].title}
        description={metaByPage[activePage].desc}
        schemaType="Store"
        schemaData={{
          telephone: COSMETICS_CONFIG.brand.phone,
          address: COSMETICS_CONFIG.brand.address,
        }}
      />
      <BackToArkaPill className="bg-[#171416] text-white border-white/20" />

      {/* REAL IRANIAN COSMETICS STORE 2-ROW HEADER (LARA Layout Style) */}
      <header className="sticky top-0 z-50 bg-white border-b border-zinc-200 shadow-2xs">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
          <button type="button" onClick={() => navigatePage("home")} className="flex items-baseline gap-2 whitespace-nowrap shrink-0">
            <span className="font-classic-display text-2xl md:text-3xl font-black tracking-tight text-[#171416]">
              {COSMETICS_CONFIG.brand.name}
            </span>
            <span className="font-latin-serif text-xs tracking-widest text-zinc-400">
              {COSMETICS_CONFIG.brand.latinMark}
            </span>
          </button>

          {/* Center Pill Search Bar with Black Submit Button */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              scrollTo("#cosmetics-all-grid", -110);
            }}
            className="hidden sm:flex flex-1 max-w-md items-center bg-[#F4F3F5] border border-zinc-200 rounded-xl p-1"
          >
            <Search className="w-4 h-4 text-zinc-400 mr-2.5 shrink-0" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="دنبال چی هستی؟"
              className="flex-1 h-8 px-2 bg-transparent text-xs text-[#171416] focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 h-8 rounded-lg bg-[#171416] text-white text-xs font-bold hover:bg-[#9F1239] transition-colors shrink-0"
            >
              جستجو
            </button>
          </form>

          <div className="flex items-center gap-3 md:gap-5 shrink-0">
            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              className="hidden md:flex items-center gap-1.5 text-xs font-bold text-zinc-700 hover:text-[#171416] whitespace-nowrap shrink-0"
            >
              <User className="w-4 h-4" />
              <span>حساب کاربری</span>
            </button>

            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-[#F4F3F5] hover:bg-zinc-200/70 text-[#171416] text-xs font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4 text-[#9F1239]" />
              <span>
                سبد {bag.length > 0 ? formatToman(bagTotal) : "۰ تومان"}
              </span>
            </button>
          </div>
        </div>

        {/* Sub Nav Bar */}
        <div className="border-t border-zinc-100 bg-white">
          <div className="max-w-[1360px] mx-auto px-4 md:px-8 h-11 flex items-center justify-between gap-6 text-xs overflow-x-auto cosmetics-scroll-row">
            <div className="flex items-center gap-6 shrink-0">
              {navLinks.map((n) => (
                <button
                  key={n.key}
                  type="button"
                  onClick={() => navigatePage(n.key)}
                  className={`font-bold whitespace-nowrap shrink-0 ${
                    activePage === n.key ? "text-[#9F1239]" : "text-zinc-700 hover:text-[#9F1239]"
                  }`}
                >
                  {n.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => navigatePage("home", "#cosmetics-routine")}
                className="font-bold text-zinc-700 hover:text-[#9F1239] whitespace-nowrap shrink-0"
              >
                روتین پوستی
              </button>
            </div>
            <span className="hidden lg:inline text-[11px] text-zinc-500 shrink-0">
              ارسال رایگان سفارش‌های بالای ۱٬۸۰۰٬۰۰۰ تومان
            </span>
          </div>
        </div>
      </header>

      {activePage === "home" ? (
      <main className="max-w-[1360px] mx-auto px-4 md:px-8 py-6 space-y-10">
        {/* CIRCULAR BRANDS RAIL */}
        <section aria-label="برندهای محبوب">
          <div className="flex items-center gap-5 overflow-x-auto cosmetics-scroll-row py-1">
            {COSMETICS_CONFIG.brandCircles.map((br) => {
              const selected = activeBrandFilter === br.title;
              return (
                <button
                  key={br.id}
                  type="button"
                  onClick={() => {
                    setActiveBrandFilter(selected ? "" : br.title);
                    scrollTo("#cosmetics-all-grid", -110);
                  }}
                  className="flex flex-col items-center gap-2 shrink-0 group"
                >
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center font-latin-serif text-[10px] font-bold tracking-wider border-2 transition-transform group-hover:scale-105 ${
                      selected ? "border-[#9F1239] ring-2 ring-[#9F1239]/30" : "border-zinc-200"
                    }`}
                    style={{ backgroundColor: br.bg, color: br.fg }}
                  >
                    {br.latin}
                  </div>
                  <span className={`text-[11px] font-bold ${selected ? "text-[#9F1239]" : "text-zinc-700"}`}>
                    {br.title}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* ROUNDED FULL-WIDTH EDITORIAL HERO BANNER CAROUSEL */}
        <section className="relative rounded-2xl overflow-hidden border border-zinc-200 bg-[#EFE8E3]">
          <div className="grid md:grid-cols-12 items-center min-h-[260px] md:min-h-[340px]">
            <div className="md:col-span-6 p-7 md:p-12 space-y-4">
              <p className="font-latin-serif tracking-[0.25em] text-xs font-bold text-zinc-500">
                {activeSlide.brandLabel}
              </p>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#171416] leading-tight text-balance">
                {activeSlide.title}
              </h1>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-md">
                {activeSlide.subtitle}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory(activeSlide.targetCategory);
                  scrollTo("#cosmetics-all-grid", -110);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#171416] text-white text-xs font-bold hover:bg-[#9F1239] transition-colors inline-flex items-center gap-2"
              >
                <span>{activeSlide.ctaText}</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            <div className="md:col-span-6 h-56 md:h-[340px]">
              <SafeImage
                src={activeSlide.image}
                alt={activeSlide.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-white/80 backdrop-blur px-2.5 py-1 rounded-full">
            {COSMETICS_CONFIG.heroSlides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`اسلاید ${toFa(idx + 1)}`}
                onClick={() => setHeroSlideIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === heroSlideIdx ? "w-5 bg-[#9F1239]" : "w-2 bg-zinc-400"
                }`}
              />
            ))}
          </div>
        </section>

        {/* CATEGORIES TILES STRIP (دسته‌ها) */}
        <section id="cosmetics-categories" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm md:text-base font-black text-[#171416]">دسته‌ها</h2>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("همه");
                setActiveBrandFilter("");
                scrollTo("#cosmetics-all-grid", -110);
              }}
              className="text-xs font-bold text-[#9F1239] hover:underline"
            >
              نمایش همه
            </button>
          </div>

          <div className="grid grid-cols-4 lg:grid-cols-8 gap-3">
            {COSMETICS_CONFIG.categoryTiles.map((tile) => (
              <button
                key={tile.id}
                type="button"
                onClick={() => {
                  setActiveCategory(tile.filterCat);
                  setActiveBrandFilter("");
                  scrollTo("#cosmetics-all-grid", -110);
                }}
                className="group bg-white rounded-xl border border-zinc-200/80 hover:border-[#9F1239]/50 p-3 text-center transition-all flex flex-col items-center gap-2"
              >
                <div className="w-full aspect-square rounded-lg overflow-hidden bg-[#F8F7F8]">
                  <SafeImage
                    src={tile.image}
                    alt={tile.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <span className="text-[11px] font-bold text-[#171416] line-clamp-1">{tile.title}</span>
              </button>
            ))}
          </div>
        </section>

        {/* AMAZING OFFERS CAROUSEL STRIP (پیشنهادات شگفت‌انگیز) */}
        <section
          id="cosmetics-amazing"
          className="rounded-2xl bg-white border border-zinc-200 p-4 md:p-5"
        >
          <div className="flex items-stretch gap-4 overflow-x-auto cosmetics-scroll-row pb-1">
            {/* Dark Burgundy Promo Box */}
            <div className="w-[170px] sm:w-[190px] shrink-0 rounded-xl bg-gradient-to-b from-[#6B122B] to-[#3B0816] text-white p-5 flex flex-col items-center justify-between text-center">
              <div className="space-y-3">
                <p className="text-sm font-black leading-snug">پیشنهادات شگفت‌انگیز</p>
                <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 mx-auto flex items-center justify-center">
                  <Percent className="w-6 h-6 text-rose-200" />
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("همه");
                  scrollTo("#cosmetics-all-grid", -110);
                }}
                className="text-xs font-bold inline-flex items-center gap-1 text-rose-100 hover:text-white"
              >
                <span>نمایش همه</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>

            {amazingProducts.map((p) => (
              <CosmeticCard
                key={p.id}
                product={p}
                selectedShade={selectedShades[p.id]}
                onSelectShade={handleSelectShade}
                onOpen={setDetailProduct}
                onQuickAdd={addToBag}
              />
            ))}
          </div>
        </section>

        {/* SEASONAL CAMPAIGN BANNER */}
        <section className="rounded-2xl overflow-hidden bg-gradient-to-l from-[#D96B84] via-[#E58A9D] to-[#C85370] text-white p-6 md:px-10 md:py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-rose-100">جشنواره ویژه محصولات مراقبت پوست و میکاپ آرکا</p>
            <h2 className="text-2xl md:text-4xl font-black mt-1">
              تا ۴۰٪ تخفیف روی ست‌های منتخب زیبایی
            </h2>
          </div>
          <button
            type="button"
            onClick={() => scrollTo("#cosmetics-routine", -110)}
            className="px-6 py-3 rounded-xl bg-white text-[#9F1239] font-black text-xs md:text-sm hover:bg-rose-50 transition-colors shrink-0"
          >
            ساخت ست با تخفیف ویژه
          </button>
        </section>

        {/* SKINCARE SHELF */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base md:text-lg font-black text-[#171416]">مراقبت تخصصی پوست</h2>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("مراقبت پوست");
                scrollTo("#cosmetics-all-grid", -110);
              }}
              className="text-xs font-bold text-zinc-500 hover:text-[#9F1239] inline-flex items-center gap-1"
            >
              <span>نمایش همه</span>
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-stretch gap-4 overflow-x-auto cosmetics-scroll-row pb-1">
            {skincareProducts.map((p) => (
              <CosmeticCard
                key={p.id}
                product={p}
                selectedShade={selectedShades[p.id]}
                onSelectShade={handleSelectShade}
                onOpen={setDetailProduct}
                onQuickAdd={addToBag}
              />
            ))}
          </div>
        </section>

        {/* 2-COLUMN PROMO BANNERS (Matching Reference Screenshot Duo) */}
        <section className="grid md:grid-cols-2 gap-5">
          <div className="rounded-2xl overflow-hidden bg-[#ECE6DE] border border-zinc-200 grid grid-cols-12 items-center">
            <div className="col-span-6 p-6 space-y-2.5">
              <p className="text-[11px] font-bold text-[#9F1239]">فرمولاسیون گیاهی</p>
              <h3 className="text-lg md:text-xl font-black text-[#171416] leading-snug">
                راز شادابی و شفافیت پوست
              </h3>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("مراقبت پوست");
                  scrollTo("#cosmetics-all-grid", -110);
                }}
                className="px-4 py-2 rounded-lg bg-[#171416] text-white text-xs font-bold inline-flex items-center gap-1"
              >
                <span>مشاهده و خرید</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="col-span-6 h-44 md:h-52">
              <SafeImage
                src={COSMETICS_CONFIG.media.skincareDropper}
                alt="محصولات مراقبت پوستی آرکا"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden bg-[#F1E8EC] border border-zinc-200 grid grid-cols-12 items-center">
            <div className="col-span-6 p-6 space-y-2.5">
              <p className="text-[11px] font-bold text-[#9F1239]">پیگمنت مخملی</p>
              <h3 className="text-lg md:text-xl font-black text-[#171416] leading-snug">
                زیبایی طبیعی و بی‌نقص چهره
              </h3>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("آرایش چهره");
                  scrollTo("#cosmetics-all-grid", -110);
                }}
                className="px-4 py-2 rounded-lg bg-[#171416] text-white text-xs font-bold inline-flex items-center gap-1"
              >
                <span>مشاهده و خرید</span>
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="col-span-6 h-44 md:h-52">
              <SafeImage
                src={COSMETICS_CONFIG.media.makeupKit}
                alt="مجموعه رژلب و رژگونه آرکا"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* MAKEUP & FRAGRANCE SHELVES */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base md:text-lg font-black text-[#171416]">آرایش صورت، لب و عطرها</h2>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("آرایش چهره");
                scrollTo("#cosmetics-all-grid", -110);
              }}
              className="text-xs font-bold text-zinc-500 hover:text-[#9F1239] inline-flex items-center gap-1"
            >
              <span>نمایش همه</span>
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-stretch gap-4 overflow-x-auto cosmetics-scroll-row pb-1">
            {[...makeupProducts, ...fragranceProducts].map((p) => (
              <CosmeticCard
                key={p.id}
                product={p}
                selectedShade={selectedShades[p.id]}
                onSelectShade={handleSelectShade}
                onOpen={setDetailProduct}
                onQuickAdd={addToBag}
              />
            ))}
          </div>
        </section>

        {/* FULL INTERACTIVE FILTERABLE STOREFRONT GRID */}
        <section id="cosmetics-all-grid" className="space-y-5 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base md:text-lg font-black text-[#171416]">
                همه محصولات فروشگاه
                {activeBrandFilter ? ` · ${activeBrandFilter}` : ""}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {COSMETICS_CONFIG.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                    activeCategory === cat
                      ? "bg-[#9F1239] text-white border-[#9F1239]"
                      : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
              {activeBrandFilter ? (
                <button
                  type="button"
                  onClick={() => setActiveBrandFilter("")}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-zinc-200 text-zinc-800"
                >
                  حذف فیلتر برند
                </button>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredProducts.map((p) => (
              <CosmeticCard
                key={p.id}
                product={p}
                selectedShade={selectedShades[p.id]}
                onSelectShade={handleSelectShade}
                onOpen={setDetailProduct}
                onQuickAdd={addToBag}
              />
            ))}
          </div>
        </section>

        {/* ROUTINE BUILDER */}
        <section id="cosmetics-routine">
          <SkinRoutineBuilder onAddBundle={addToBag} />
        </section>

        {/* 4 TRUST PILLARS ABOVE FOOTER */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-6 border-t border-zinc-200 text-xs">
          {[
            { icon: ShieldCheck, title: "امنیت کامل", sub: "دارای درگاه ایمن و مطمئن" },
            { icon: BadgeCheck, title: "بهترین قیمت", sub: "مطمئن باش کف قیمت بازار" },
            { icon: Headphones, title: "پشتیبانی خوب", sub: "همیشه آماده پاسخگویی" },
            { icon: Truck, title: "ارسال سریع", sub: "بسته‌بندی ایمن و فوری" },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-xl border border-zinc-200 p-4 flex items-center gap-3">
              <item.icon className="w-7 h-7 text-[#9F1239] shrink-0" />
              <div>
                <p className="font-black text-[#171416]">{item.title}</p>
                <p className="text-[11px] text-zinc-500 mt-0.5">{item.sub}</p>
              </div>
            </div>
          ))}
        </section>
      </main>
      ) : null}

      {activePage === "shop" ? (
        <main className="max-w-[1360px] mx-auto px-4 md:px-8 py-8 space-y-6">
          <div className="bg-white rounded-2xl border border-zinc-200 p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-[#9F1239]">کاتالوگ اختصاصی آرایشی و پوستی</p>
              <h1 className="text-2xl md:text-3xl font-black text-[#171416] mt-1">فروشگاه لوازم آرایشی، عطر و مراقبت پوست</h1>
            </div>
            <div className="flex flex-wrap gap-2">
              {COSMETICS_CONFIG.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    activeCategory === cat
                      ? "bg-[#9F1239] text-white border-[#9F1239]"
                      : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-300"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredProducts.map((p) => (
              <CosmeticCard
                key={p.id}
                product={p}
                selectedShade={selectedShades[p.id]}
                onSelectShade={handleSelectShade}
                onOpen={setDetailProduct}
                onQuickAdd={addToBag}
              />
            ))}
          </div>
        </main>
      ) : null}

      {activePage === "about" ? (
        <main className="max-w-[1360px] mx-auto px-4 md:px-8 py-8 space-y-8">
          <div className="bg-white rounded-2xl border border-zinc-200 p-6 md:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-bold text-[#9F1239]">درباره {COSMETICS_CONFIG.brand.fullName}</p>
              <h1 className="text-2xl md:text-4xl font-black text-[#171416]">تضمین اصالت محصولات وارداتی و انتخاب هوشمند شید</h1>
              <p className="text-sm text-zinc-600 leading-relaxed">{COSMETICS_CONFIG.brand.description}</p>
            </div>
            <div className="lg:col-span-6 h-64 rounded-2xl overflow-hidden bg-[#F8F7F8]">
              <SafeImage src={COSMETICS_CONFIG.media.skincareDropper} alt="مراقبت پوست تخصصی آرکا" className="w-full h-full object-cover" />
            </div>
          </div>
          <SkinRoutineBuilder onAddBundle={addToBag} />
        </main>
      ) : null}

      {activePage === "contact" ? (
        <main className="max-w-[1360px] mx-auto px-4 md:px-8 py-8 space-y-6">
          <div>
            <p className="text-xs font-bold text-[#9F1239]">پشتیبانی و مشاوره زیبایی</p>
            <h1 className="text-2xl md:text-3xl font-black text-[#171416] mt-1">تماس با فروشگاه آرکا بیوتی استور</h1>
          </div>

          <DemoContactPanel
            brandName={COSMETICS_CONFIG.brand.fullName}
            phone={COSMETICS_CONFIG.brand.phone}
            address={COSMETICS_CONFIG.brand.address}
            hours={COSMETICS_CONFIG.brand.hours}
            instagram={COSMETICS_CONFIG.brand.instagram}
            topics={["مشاوره انتخاب شید کرم‌پودر و رژلب", "ساخت پک هدیه و ست پوستی", "پیگیری سفارش و ارسال سریع", "همکاری برندها"]}
            theme={{
              surfaceClass: "bg-white rounded-2xl border border-zinc-200",
              inputClass: "rounded-xl bg-[#F4F3F5] border border-zinc-200 focus:border-[#9F1239] text-[#171416]",
              buttonClass: "rounded-xl bg-[#9F1239] text-white hover:bg-[#171416] transition-colors",
              accentTextClass: "text-[#9F1239]",
              mutedTextClass: "text-zinc-600",
            }}
          />
        </main>
      ) : null}

      {/* DARK STRUCTURED FOOTER (Matching Reference Screenshot) */}
      <footer id="cosmetics-footer" className="bg-[#141416] text-zinc-300 rounded-t-3xl mt-4 pt-8 pb-10 px-5 md:px-10">
        <div className="max-w-[1360px] mx-auto space-y-8">
          {/* Hotline Bar */}
          <div className="rounded-xl bg-white/5 border border-white/10 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span>{COSMETICS_CONFIG.brand.hours}</span>
            <span className="font-bold text-white inline-flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-rose-400" />
              <span>{COSMETICS_CONFIG.brand.phone}</span>
            </span>
          </div>

          <div className="grid md:grid-cols-12 gap-8 text-xs">
            <div className="md:col-span-5 space-y-3">
              <p className="font-classic-display text-3xl font-black text-white">
                {COSMETICS_CONFIG.brand.name}
              </p>
              <p className="text-zinc-400 leading-relaxed max-w-sm">
                {COSMETICS_CONFIG.brand.address}
              </p>
              <div className="flex items-center gap-2 pt-1">
                <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white">
                  <Instagram className="w-4 h-4" />
                </span>
                <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white">
                  <Send className="w-4 h-4" />
                </span>
              </div>
            </div>

            <div className="md:col-span-3 space-y-2">
              <p className="font-bold text-white mb-2">صفحات فروشگاه</p>
              <ul className="space-y-1.5 text-zinc-400">
                {navLinks.map((n) => (
                  <li key={n.key}>
                    <button type="button" onClick={() => navigatePage(n.key)} className="hover:text-white">
                      {n.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2 space-y-2">
              <p className="font-bold text-white mb-2">محبوب‌ها</p>
              <ul className="space-y-1.5 text-zinc-400">
                <li>
                  <button type="button" onClick={() => scrollTo("#cosmetics-amazing", -110)} className="hover:text-white">
                    شگفت‌انگیزها
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => { setActiveCategory("عطر و بدن"); scrollTo("#cosmetics-all-grid", -110); }} className="hover:text-white">
                    عطر و بادی‌میست
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 flex md:justify-end">
              <div className="w-24 h-24 rounded-xl bg-white text-[#171416] p-2.5 flex flex-col items-center justify-center text-center">
                <ShieldCheck className="w-7 h-7 text-blue-700 mb-1" />
                <span className="text-[10px] font-black leading-tight">نماد اعتماد فروشگاه آرکا</span>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] text-zinc-500">
            <span>تمامی حقوق برای فروشگاه اینترنتی لوازم آرایشی آرکا محفوظ است.</span>
            <span>ضمانت اصالت و سلامت کالا</span>
          </div>
        </div>
      </footer>

      <CosmeticsProductDrawer
        product={detailProduct}
        selectedShade={detailProduct ? selectedShades[detailProduct.id] : undefined}
        onSelectShade={handleSelectShade}
        onClose={() => setDetailProduct(null)}
        onAddToBag={addToBag}
      />

      <CosmeticsBagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        items={bag}
        onRemove={removeFromBag}
        onClear={() => setBag([])}
      />

      <Drawer
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        title="ورود به حساب کاربری آرکا"
        className="bg-white text-[#171416]"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setAccountOpen(false);
          }}
          className="space-y-4 py-4"
        >
          <p className="text-xs text-zinc-600 leading-relaxed">
            برای پیگیری سفارش‌ها و استفاده از تخفیف‌های باشگاه مشتریان شماره همراه خود را وارد کنید.
          </p>
          <input
            type="tel"
            required
            placeholder="۰۹۱۲۳۴۵۶۷۸۹"
            className="w-full h-11 px-4 rounded-xl border border-zinc-300 text-sm focus:outline-none focus:border-[#9F1239]"
          />
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#9F1239] text-white font-bold text-sm"
          >
            ارسال کد تایید
          </button>
        </form>
      </Drawer>
    </div>
  );
}
