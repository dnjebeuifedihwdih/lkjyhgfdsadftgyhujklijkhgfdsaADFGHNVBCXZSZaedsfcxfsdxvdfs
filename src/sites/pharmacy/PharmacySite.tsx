import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  ArrowUpLeft,
  BadgeCheck,
  FileText,
  Lock,
  MapPin,
  Menu,
  MessageCircle,
  Mic,
  PhoneCall,
  Search,
  ShieldCheck,
  ShoppingBag,
  Snowflake,
  Truck,
} from "lucide-react";
import "./theme.css";
import { PHARMACY_CONFIG } from "./config";
import { PharmacyMiniApps } from "./components/PharmacyTools";
import { CartItem, PharmacistChatWidget, PharmacyCartDrawer, PrescriptionUploader } from "./components/PharmacyFlow";
import { CustomCursor } from "../../shared/motion/CustomCursor";
import { Reveal } from "../../shared/motion/MotionPrimitives";
import { StoriesRail } from "../../shared/components/Stories";
import { Accordion, BackToArkaPill, Drawer, RouteMeta, SafeImage, useRouteTransition } from "../../shared/components/UiPrimitives";
import { DemoContactPanel, DemoPageKey, normalizeDemoPage } from "../../shared/components/DemoSubpages";
import { SearchGroundingWidget } from "../../shared/components/SearchGroundingWidget";
import { formatToman, toFa } from "../../shared/utils/persian";
import { useLenisScroll } from "../../shared/motion/LenisProvider";

export default function PharmacySite() {
  const { page } = useParams<{ page?: string }>();
  const activePage: DemoPageKey = normalizeDemoPage(page);
  const go = useRouteTransition();
  const { scrollTo } = useLenisScroll();

  const [searchText, setSearchText] = useState("");
  const [voiceActive, setVoiceActive] = useState(false);
  const [activeCat, setActiveCat] = useState("همه");
  const [rxAttached, setRxAttached] = useState(false);
  const [rxNotice, setRxNotice] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bounceId, setBounceId] = useState<string | null>(null);

  const hour = new Date().getHours();
  const isOpenNow = hour >= 8 && hour < 23;

  const suggestions = useMemo(() => {
    const q = searchText.trim();
    if (!q) return [];
    return PHARMACY_CONFIG.products.filter(
      (p) => p.name.includes(q) || p.category.includes(q) || p.ircCode.toLowerCase().includes(q.toLowerCase())
    );
  }, [searchText]);

  const visibleProducts = useMemo(() => {
    return PHARMACY_CONFIG.products.filter((p) => {
      if (activeCat !== "همه" && p.category !== activeCat) return false;
      if (
        searchText.trim() &&
        !p.name.includes(searchText.trim()) &&
        !p.category.includes(searchText.trim()) &&
        !p.ircCode.toLowerCase().includes(searchText.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [activeCat, searchText]);

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const navigatePage = (next: DemoPageKey, anchor?: string) => {
    setMobileMenuOpen(false);
    const target = next === "home" ? "/pharmacy" : `/pharmacy/${next}`;
    go(target);
    window.setTimeout(() => {
      if (anchor) scrollTo(anchor, -90);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }, 60);
  };

  const handleAddToCart = (product: (typeof PHARMACY_CONFIG.products)[number]) => {
    if (product.requiresRx && !rxAttached) {
      setRxNotice(`برای افزودن «${product.name}» ابتدا باید در میز پذیرش نسخه، تصویر یا کد رهگیری نسخه پزشک را ثبت کنید.`);
      if (activePage !== "home" && activePage !== "shop") {
        navigatePage("home", "#pharmacy-rx");
      } else {
        scrollTo("#pharmacy-rx", -90);
      }
      return;
    }
    setRxNotice("");
    setBounceId(product.id);
    window.setTimeout(() => setBounceId(null), 240);
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1 }];
    });
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const navLinks: { key: DemoPageKey; label: string }[] = [
    { key: "home", label: "خانه" },
    { key: "shop", label: "داروخانه و مکمل" },
    { key: "about", label: "درباره کلینیک" },
    { key: "contact", label: "تماس با ما" },
  ];

  const metaByPage: Record<DemoPageKey, { title: string; desc: string }> = {
    home: {
      title: `${PHARMACY_CONFIG.brand.name} | ${PHARMACY_CONFIG.brand.tagline}`,
      desc: PHARMACY_CONFIG.brand.description,
    },
    shop: {
      title: `فروشگاه و کاتالوگ دارویی | ${PHARMACY_CONFIG.brand.name}`,
      desc: "خرید آنلاین مکمل‌های تخصصی، محصولات پوستی دارای کد اصالت TTAC و ثبت نسخه الکترونیک.",
    },
    about: {
      title: `درباره کلینیک و استاندارد زنجیره سرد | ${PHARMACY_CONFIG.brand.name}`,
      desc: `آشنایی با تیم داروسازان ${PHARMACY_CONFIG.brand.name} به سرپرستی ${PHARMACY_CONFIG.brand.pharmacistName}.`,
    },
    contact: {
      title: `تماس با داروخانه و مشاوره مستقیم | ${PHARMACY_CONFIG.brand.name}`,
      desc: `ارتباط مستقیم با داروساز، ثبت درخواست نسخه و نشانی حضوری: ${PHARMACY_CONFIG.brand.address}`,
    },
  };

  const renderProductGrid = (items: typeof PHARMACY_CONFIG.products) => (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((p) => {
        const locked = p.requiresRx && !rxAttached;
        const isBouncing = bounceId === p.id;
        return (
          <article
            key={p.id}
            className="rounded-2xl bg-white border border-[#092E26]/10 overflow-hidden flex flex-col justify-between clinical-card-hover"
          >
            <div>
              <div className="aspect-[4/3] bg-[#EFF5F3] border-b border-[#092E26]/8 relative overflow-hidden">
                <SafeImage src={p.image} alt={p.name} className="w-full h-full object-cover" />
              </div>

              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#0E6B58] gap-2">
                  <span>{p.brandLine} · {p.category}</span>
                  <span className="font-mono-tech text-[#092E26]/70 shrink-0">{p.ircCode}</span>
                </div>
                <h3 className="font-black text-base leading-snug text-[#092E26]">{p.name}</h3>
                <p className="text-[11px] text-[#092E26]/60">{p.dosage}</p>
                <p className="text-xs text-[#092E26]/75 leading-relaxed pt-1">{p.summary}</p>
                {p.requiresRx ? (
                  <p className="text-[11px] font-bold text-amber-800 inline-flex items-center gap-1 pt-1">
                    <Lock className="w-3 h-3" />
                    <span>نیازمند ثبت کد رهگیری نسخه پزشک</span>
                  </p>
                ) : null}
              </div>
            </div>

            <div className="px-5 py-4 border-t border-[#092E26]/10 bg-[#F4F7F6]/65 flex items-center justify-between gap-3">
              <span className="font-black text-sm tabular-nums text-[#0E6B58]">
                {formatToman(p.price)}
              </span>
              <button
                type="button"
                onClick={() => handleAddToCart(p)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  isBouncing ? "scale-95" : "scale-100"
                } ${
                  locked
                    ? "bg-amber-700 text-white hover:bg-amber-800"
                    : "bg-[#092E26] text-white hover:bg-[#0E6B58]"
                }`}
              >
                {locked ? "ثبت نسخه برای خرید" : "افزودن به سبد"}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );

  return (
    <div className="pharmacy-theme min-h-screen relative overflow-x-hidden">
      <RouteMeta
        title={metaByPage[activePage].title}
        description={metaByPage[activePage].desc}
        schemaType="Pharmacy"
        schemaData={{
          telephone: PHARMACY_CONFIG.brand.phone,
          address: PHARMACY_CONFIG.brand.address,
        }}
      />
      <CustomCursor accentColor="#0E6B58" />
      <BackToArkaPill className="bg-[#092E26] text-white border-white/25" />

      {/* FLOATING ROUNDED STICKY PILL HEADER (Modern Clinical Architecture) */}
      <div className="sticky top-3 z-50 px-3 sm:px-6 pointer-events-none">
        <header className="pointer-events-auto clinical-pill-header max-w-[1260px] mx-auto rounded-full px-4 md:px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigatePage("home")}
            className="flex items-center gap-2.5 text-right whitespace-nowrap shrink-0"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#0E6B58]" />
            <span className="text-sm sm:text-base font-black text-[#092E26]">
              {PHARMACY_CONFIG.brand.shortName}
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1.5 text-xs font-bold">
            {navLinks.map((item) => {
              const active = activePage === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => navigatePage(item.key)}
                  className={`px-3.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-[#092E26] text-white"
                      : "text-[#092E26]/75 hover:text-[#092E26] hover:bg-[#E8F4F0]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setChatOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#092E26]/15 text-xs font-bold text-[#092E26] hover:bg-[#E8F4F0] whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#0E6B58]" />
              <span>مشاوره داروساز</span>
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="px-4 py-2 rounded-full bg-[#0E6B58] text-white text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#092E26] transition-colors whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="tabular-nums">سبد ({toFa(totalCount)})</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="منوی داروخانه"
              className="md:hidden w-9 h-9 rounded-full border border-[#092E26]/15 flex items-center justify-center text-[#092E26]"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </header>
      </div>

      {/* MOBILE DRAWER MENU */}
      <Drawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        title={PHARMACY_CONFIG.brand.name}
        className="bg-white text-[#092E26]"
      >
        <div className="space-y-2 py-2">
          {navLinks.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => navigatePage(item.key)}
              className={`w-full text-right px-4 py-3 rounded-xl text-sm font-bold flex items-center justify-between ${
                activePage === item.key ? "bg-[#092E26] text-white" : "bg-[#F4F7F6] text-[#092E26]"
              }`}
            >
              <span>{item.label}</span>
              <ArrowUpLeft className="w-4 h-4 opacity-70" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setChatOpen(true);
            }}
            className="w-full mt-4 py-3 rounded-xl bg-[#0E6B58] text-white text-sm font-bold"
          >
            گفت‌وگو با دکتر داروساز
          </button>
        </div>
      </Drawer>

      {/* ==================== HOME SUB-PAGE ==================== */}
      {activePage === "home" ? (
        <main className="space-y-12 pb-12">
          {/* ARCHITECTURAL SUNLIT CLINICAL BENTO HERO */}
          <section className="max-w-[1320px] mx-auto px-4 md:px-10 pt-8">
            <div className="grid lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-6 bg-white rounded-[32px] border border-[#092E26]/10 p-6 sm:p-10 flex flex-col justify-between gap-8">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#0E6B58]">
                    <span className="inline-flex items-center gap-1.5">
                      <BadgeCheck className="w-4 h-4" />
                      <span>{isOpenNow ? "پذیرش فعال بالینی" : "شیفت شبانه آنلاین فعال"}</span>
                    </span>
                    <span className="opacity-35">/</span>
                    <span className="text-[#092E26]/70">{PHARMACY_CONFIG.brand.licenseNo}</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl font-black leading-[1.14] text-[#092E26] text-balance">
                    {PHARMACY_CONFIG.brand.tagline}
                  </h1>

                  <p className="text-sm md:text-base text-[#092E26]/75 leading-relaxed max-w-xl">
                    {PHARMACY_CONFIG.brand.description}
                  </p>

                  {/* Live Clinical & IRC Search */}
                  <div className="relative pt-1">
                    <div className="flex items-center gap-2 bg-[#F4F7F6] rounded-full p-1.5 border border-[#092E26]/15 focus-within:border-[#0E6B58] focus-within:bg-white transition-colors">
                      <Search className="w-4 h-4 mr-3 text-[#0E6B58] shrink-0" />
                      <input
                        type="text"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        placeholder="جستجوی دارو، مکمل، ضدآفتاب یا کد IRC..."
                        className="flex-1 h-10 bg-transparent text-sm focus:outline-none"
                      />
                      <button
                        type="button"
                        aria-label="جستجوی صوتی"
                        onClick={() => {
                          setVoiceActive((v) => !v);
                          if (!voiceActive) setSearchText("ضدآفتاب");
                        }}
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                          voiceActive ? "bg-amber-600 text-white" : "bg-white text-[#092E26] border border-[#092E26]/10"
                        }`}
                      >
                        <Mic className="w-4 h-4" />
                      </button>
                    </div>

                    {suggestions.length > 0 && searchText.trim() ? (
                      <div className="absolute left-0 right-0 top-full mt-2 z-30 bg-white rounded-2xl border border-[#092E26]/15 shadow-xl p-2 space-y-1">
                        {suggestions.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                              setSearchText(s.name);
                              navigatePage("shop");
                            }}
                            className="w-full p-2.5 rounded-xl hover:bg-[#E8F4F0] text-right flex items-center justify-between text-xs font-bold"
                          >
                            <span>{s.name}</span>
                            <span className="text-[#0E6B58] tabular-nums">{formatToman(s.price)}</span>
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => scrollTo("#pharmacy-rx", -90)}
                      className="px-6 py-3.5 rounded-full bg-[#092E26] text-white font-bold text-sm inline-flex items-center gap-2 hover:bg-[#0E6B58] transition-colors"
                    >
                      <FileText className="w-4 h-4" />
                      <span>ثبت نسخه الکترونیک</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigatePage("shop")}
                      className="px-6 py-3.5 rounded-full bg-[#E8F4F0] text-[#092E26] font-bold text-sm hover:bg-[#D5ECE4] transition-colors"
                    >
                      ورود به فروشگاه داروخانه
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#092E26]/10 text-xs">
                    <div>
                      <span className="text-[#092E26]/60 block">مسئول فنی</span>
                      <strong className="font-black text-[#092E26]">{PHARMACY_CONFIG.brand.pharmacistName}</strong>
                    </div>
                    <div>
                      <span className="text-[#092E26]/60 block">کنترل زنجیره سرد</span>
                      <strong className="font-black text-[#0E6B58] tabular-nums">۲ تا ۸ درجه</strong>
                    </div>
                    <div>
                      <span className="text-[#092E26]/60 block">اورژانس و مشاوره</span>
                      <strong className="font-black text-[#092E26] tabular-nums">{PHARMACY_CONFIG.brand.phone}</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col gap-5">
                <div className="rounded-[32px] overflow-hidden border border-[#092E26]/10 bg-white flex-1 flex flex-col">
                  <div className="aspect-[16/10] lg:flex-1 overflow-hidden">
                    <SafeImage
                      src={PHARMACY_CONFIG.media.heroModern}
                      alt="فضای مدرن کلینیکی داروخانه آرکا"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-6 py-4 bg-white border-t border-[#092E26]/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#092E26] inline-flex items-center gap-2">
                      <Snowflake className="w-4 h-4 text-[#0E6B58]" />
                      <span>تحویل بهداشتی زیر ۴۵ دقیقه با بسته‌بندی کنترل دما</span>
                    </span>
                    <span className="font-mono-tech text-[#0E6B58] font-bold">TTAC VERIFIED</span>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => navigatePage("about")}
                    className="rounded-[24px] bg-[#E8F4F0] p-5 text-right border border-[#0E6B58]/15 hover:border-[#0E6B58]/40 transition-colors"
                  >
                    <p className="text-xs font-bold text-[#0E6B58]">درباره تیم داروسازی</p>
                    <p className="text-sm font-black mt-1 text-[#092E26]">استاندارد زنجیره سرد و مجوزها</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigatePage("contact")}
                    className="rounded-[24px] bg-[#092E26] text-white p-5 text-right hover:bg-[#0E6B58] transition-colors"
                  >
                    <p className="text-xs font-bold text-[#A7F3D0]">ارتباط و پشتیبانی</p>
                    <p className="text-sm font-black mt-1">تماس مستقیم و ارسال نسخه فوری</p>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* STORIES RAIL */}
          <section className="bg-white border-y border-[#092E26]/10 py-8">
            <div className="max-w-[1320px] mx-auto px-4 md:px-10">
              <StoriesRail
                highlights={PHARMACY_CONFIG.stories}
                heading="توصیه‌های روز داروساز"
                subheading="زمان‌بندی مصرف مکمل‌ها، مراقبت فصلی و نکات نگهداری دارو"
                theme="light"
                onAction={() => scrollTo("#pharmacy-rx", -90)}
              />
            </div>
          </section>

          {/* PRESCRIPTION INTAKE DESK */}
          <section id="pharmacy-rx" className="max-w-[1320px] mx-auto px-4 md:px-10 space-y-4">
            {rxNotice ? (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 text-xs sm:text-sm font-bold flex items-center justify-between gap-3">
                <span>{rxNotice}</span>
                <button type="button" onClick={() => setRxNotice("")} className="underline text-xs shrink-0">
                  متوجه شدم
                </button>
              </div>
            ) : null}
            <PrescriptionUploader
              rxAttached={rxAttached}
              onAttachRx={() => {
                setRxAttached(true);
                setRxNotice("");
              }}
            />
          </section>

          {/* FEATURED CATALOG PREVIEW */}
          <section id="pharmacy-catalog" className="max-w-[1320px] mx-auto px-4 md:px-10 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#092E26]/12 pb-4">
              <div>
                <p className="text-xs font-bold text-[#0E6B58]">اقلام تاییدشده وزارت بهداشت</p>
                <h2 className="text-2xl md:text-3xl font-black mt-1">منتخب داروخانه و مکمل‌های درمانی</h2>
              </div>

              <button
                type="button"
                onClick={() => navigatePage("shop")}
                className="px-5 py-2.5 rounded-full bg-white border border-[#092E26]/15 text-xs font-bold text-[#092E26] hover:border-[#0E6B58] inline-flex items-center gap-1.5 self-start md:self-auto"
              >
                <span>مشاهده کامل فروشگاه ({toFa(PHARMACY_CONFIG.products.length)} قلم)</span>
                <ArrowUpLeft className="w-3.5 h-3.5" />
              </button>
            </div>

            {renderProductGrid(visibleProducts)}
          </section>

          {/* CLINICAL MINI-APPS */}
          <section id="pharmacy-tools" className="max-w-[1320px] mx-auto px-4 md:px-10">
            <PharmacyMiniApps />
          </section>

          {/* DISPATCH JOURNEY */}
          <section className="py-12 bg-[#092E26] text-white">
            <div className="max-w-[1320px] mx-auto px-4 md:px-10">
              <div className="max-w-xl mb-8">
                <p className="text-xs font-bold text-[#A7F3D0] mb-1.5">استاندارد آماده‌سازی دارو</p>
                <h2 className="text-2xl md:text-4xl font-black">فرایند کنترل فنی تا تحویل درب منزل</h2>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {PHARMACY_CONFIG.routeJourney.map((st, idx) => (
                  <Reveal key={st.step} delay={idx * 0.05}>
                    <div className="h-full rounded-2xl bg-white/5 border border-white/15 p-5 space-y-2.5">
                      <span className="font-mono-tech text-xs font-bold text-[#A7F3D0]">{st.step}</span>
                      <h3 className="font-bold text-base">{st.title}</h3>
                      <p className="text-xs text-white/75 leading-relaxed">{st.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* CLINICAL ARTICLES + SEARCH GROUNDING + FAQ */}
          <section id="pharmacy-articles" className="max-w-[1320px] mx-auto px-4 md:px-10 space-y-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-black mb-6">یادداشت‌های علمی داروساز</h2>
              <div className="grid md:grid-cols-3 gap-5">
                {PHARMACY_CONFIG.articles.map((art) => (
                  <article key={art.id} className="rounded-2xl bg-white border border-[#092E26]/10 p-6 space-y-2.5">
                    <p className="text-xs text-[#0E6B58] font-bold">
                      {art.category} · {art.readTime}
                    </p>
                    <h3 className="font-black text-base leading-snug">{art.title}</h3>
                    <p className="text-xs text-[#092E26]/75 leading-relaxed">{art.excerpt}</p>
                  </article>
                ))}
              </div>
            </div>

            <SearchGroundingWidget
              domain="pharmacy"
              title="استعلام دانشنامه‌ای مراقبت سلامت عمومی"
              subtitle="پاسخ‌های کوتاه مستند از وب برای بهداشت روزانه — جایگزین مشاوره پزشک و داروساز نیست"
              suggestions={[
                "راه‌های کاهش حساسیت فصلی بهار به صورت غیردارویی",
                "نکات نگهداری صحیح انسولین و داروهای یخچالی",
                "تفاوت ویتامین D3 و D2 در جذب بدن",
              ]}
              containerClass="rounded-2xl bg-white border border-[#092E26]/12 text-[#092E26]"
              buttonClass="bg-[#0E6B58] text-white"
              accentTextClass="text-[#0E6B58]"
            />

            <div className="max-w-3xl">
              <h3 className="text-xl md:text-2xl font-black mb-5">سوالات متداول پذیرش و ارسال</h3>
              <Accordion items={PHARMACY_CONFIG.faqs} borderClass="border-[#092E26]/12" itemBgClass="bg-white" />
            </div>
          </section>
        </main>
      ) : null}

      {/* ==================== SHOP SUB-PAGE ==================== */}
      {activePage === "shop" ? (
        <main className="max-w-[1320px] mx-auto px-4 md:px-10 py-10 space-y-8">
          <div className="rounded-[28px] bg-white border border-[#092E26]/10 p-6 md:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#0E6B58]">کاتالوگ اختصاصی آرکا فارما</p>
              <h1 className="text-2xl md:text-4xl font-black text-[#092E26]">فروشگاه دارو، مکمل و محصولات پوستی</h1>
              <p className="text-xs text-[#092E26]/70 max-w-xl">
                کلیه اقلام با اصالت کد TTAC عرضه می‌شوند و اقلام نسخه‌ای پس از ثبت نسخه الکترونیک فعال می‌گردند.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {PHARMACY_CONFIG.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCat(cat.title)}
                  className={`px-4 py-2 rounded-full text-xs font-bold border transition-colors ${
                    activeCat === cat.title
                      ? "bg-[#092E26] text-white border-[#092E26]"
                      : "bg-[#F4F7F6] border-[#092E26]/12 text-[#092E26]/80 hover:border-[#0E6B58]"
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          <section id="pharmacy-rx" className="space-y-4">
            {rxNotice ? (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 text-xs sm:text-sm font-bold flex items-center justify-between gap-3">
                <span>{rxNotice}</span>
                <button type="button" onClick={() => setRxNotice("")} className="underline text-xs shrink-0">
                  بستن
                </button>
              </div>
            ) : null}
            <PrescriptionUploader
              rxAttached={rxAttached}
              onAttachRx={() => {
                setRxAttached(true);
                setRxNotice("");
              }}
            />
          </section>

          {renderProductGrid(visibleProducts)}
        </main>
      ) : null}

      {/* ==================== ABOUT SUB-PAGE ==================== */}
      {activePage === "about" ? (
        <main className="max-w-[1320px] mx-auto px-4 md:px-10 py-10 space-y-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center bg-white rounded-[32px] border border-[#092E26]/10 p-6 md:p-10">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold text-[#0E6B58]">درباره داروخانه و کلینیک سلامت آرکا</p>
              <h1 className="text-3xl md:text-5xl font-black leading-tight text-[#092E26]">
                معماری مدرن سلامت با نظارت مستقیم داروساز
              </h1>
              <p className="text-sm text-[#092E26]/75 leading-relaxed">
                {PHARMACY_CONFIG.brand.description} ما باور داریم فضای داروخانه باید آرام، دقیق و شفاف باشد تا بیمار با اطمینان کامل داروها و مکمل‌های مورد نیاز خود را دریافت کند.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 pt-2 text-xs">
                <div className="p-4 rounded-2xl bg-[#F4F7F6] border border-[#092E26]/10 space-y-1">
                  <ShieldCheck className="w-5 h-5 text-[#0E6B58]" />
                  <p className="font-black text-[#092E26]">{PHARMACY_CONFIG.brand.pharmacistName}</p>
                  <p className="text-[#092E26]/70">{PHARMACY_CONFIG.brand.pharmacistCode}</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#E8F4F0] border border-[#0E6B58]/15 space-y-1">
                  <Snowflake className="w-5 h-5 text-[#0E6B58]" />
                  <p className="font-black text-[#092E26]">استاندارد زنجیره سرد ۲ تا ۸°C</p>
                  <p className="text-[#092E26]/70">کنترل دمای پیوسته ویال‌ها و سرم‌های تخصصی</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-[24px] overflow-hidden border border-[#092E26]/10">
                <SafeImage
                  src={PHARMACY_CONFIG.media.heroModern}
                  alt="تیم داروسازی کلینیک آرکا"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <PharmacyMiniApps />
        </main>
      ) : null}

      {/* ==================== CONTACT SUB-PAGE ==================== */}
      {activePage === "contact" ? (
        <main className="max-w-[1320px] mx-auto px-4 md:px-10 py-10 space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-bold text-[#0E6B58]">پاسخگویی سریع داروساز</p>
            <h1 className="text-3xl md:text-4xl font-black text-[#092E26]">تماس با داروخانه و کلینیک آرکا</h1>
          </div>

          <DemoContactPanel
            brandName={PHARMACY_CONFIG.brand.name}
            phone={PHARMACY_CONFIG.brand.phone}
            address={PHARMACY_CONFIG.brand.address}
            hours={PHARMACY_CONFIG.brand.hours}
            email={PHARMACY_CONFIG.brand.email}
            instagram={PHARMACY_CONFIG.brand.instagram}
            topics={[
              "استعلام موجودی داروی نسخه‌ای",
              "مشاوره تداخل دارویی و مکمل",
              "پیگیری ارسال زنجیره سرد",
              "انتقادات و پیشنهادها",
            ]}
            theme={{
              surfaceClass: "bg-white rounded-[28px] border border-[#092E26]/12",
              inputClass: "rounded-xl bg-[#F4F7F6] border border-[#092E26]/15 focus:border-[#0E6B58] focus:bg-white",
              buttonClass: "rounded-full bg-[#0E6B58] text-white hover:bg-[#092E26] transition-colors",
              accentTextClass: "text-[#0E6B58]",
              mutedTextClass: "text-[#092E26]/70",
            }}
          />
        </main>
      ) : null}

      {/* CLINICAL LICENSE & ISOLATED NAVIGATION FOOTER */}
      <footer className="bg-[#092E26] text-white py-12 px-5 md:px-10 border-t border-white/10 mt-10">
        <div className="max-w-[1320px] mx-auto space-y-8">
          <div className="grid md:grid-cols-12 gap-8 items-start text-xs">
            <div className="md:col-span-4 space-y-2.5">
              <p className="text-xl font-black">{PHARMACY_CONFIG.brand.name}</p>
              <p className="opacity-80 flex items-start gap-2 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#A7F3D0] shrink-0 mt-0.5" />
                <span>{PHARMACY_CONFIG.brand.address}</span>
              </p>
              <p className="opacity-70">{PHARMACY_CONFIG.brand.hours}</p>
            </div>

            <div className="md:col-span-3 space-y-2">
              <p className="font-bold text-[#A7F3D0] mb-2">دسترسی صفحات</p>
              <div className="flex flex-col items-start gap-1.5">
                {navLinks.map((n) => (
                  <button
                    key={n.key}
                    type="button"
                    onClick={() => navigatePage(n.key)}
                    className="opacity-85 hover:opacity-100 hover:text-[#A7F3D0] transition-colors"
                  >
                    {n.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 p-4 rounded-2xl bg-white/5 border border-white/15 space-y-1.5">
              <p className="font-bold text-[#A7F3D0]">مسئولیت فنی و مجوز رسمی</p>
              <p>{PHARMACY_CONFIG.brand.pharmacistName}</p>
              <p className="opacity-80">{PHARMACY_CONFIG.brand.pharmacistCode}</p>
              <p className="opacity-80">{PHARMACY_CONFIG.brand.licenseNo}</p>
            </div>

            <div className="md:col-span-2 space-y-2 font-bold">
              <p className="flex items-center gap-2 text-[#A7F3D0]">
                <PhoneCall className="w-4 h-4" />
                <span>{PHARMACY_CONFIG.brand.phone}</span>
              </p>
              <p className="font-normal opacity-80">اورژانس: {PHARMACY_CONFIG.brand.emergencyPhone}</p>
              <p className="font-normal opacity-80 inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#A7F3D0]" />
                <span>تحویل زنجیره سرد</span>
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-amber-300/30 text-xs text-amber-200 font-bold">
            سلب مسئولیت پزشکی: اطلاعات این وب‌سایت جایگزین مشاوره پزشک یا داروساز نیست و هیچ توصیه درمانی یا تجویز دوز دارو ارائه نمی‌کند.
          </div>
        </div>
      </footer>

      <PharmacistChatWidget open={chatOpen} onToggle={setChatOpen} />
      <PharmacyCartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={updateCartQty}
        onClear={() => setCart([])}
      />
    </div>
  );
}
