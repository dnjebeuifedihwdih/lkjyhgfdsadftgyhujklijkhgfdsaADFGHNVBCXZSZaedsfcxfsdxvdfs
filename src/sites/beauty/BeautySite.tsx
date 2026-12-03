import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowUpLeft,
  CalendarCheck,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import "./theme.css";
import { BEAUTY_CONFIG } from "./config";
import { BeforeAfterSlider, BeautyBookingWizard, StyleFinderModal } from "./components/BeautyInteractive";
import { CustomCursor } from "../../shared/motion/CustomCursor";
import { KineticText, Magnetic, Marquee, Reveal, SplitText } from "../../shared/motion/MotionPrimitives";
import { StoriesRail } from "../../shared/components/Stories";
import { Accordion, BackToArkaPill, Lightbox, RouteMeta, SafeImage, useRouteTransition } from "../../shared/components/UiPrimitives";
import { DemoContactPanel, DemoPageKey, normalizeDemoPage } from "../../shared/components/DemoSubpages";
import { SearchGroundingWidget } from "../../shared/components/SearchGroundingWidget";
import { formatToman, toFa, useReducedMotionPref } from "../../shared/utils/persian";
import { useLenisScroll } from "../../shared/motion/LenisProvider";

export default function BeautySite() {
  const { page } = useParams<{ page?: string }>();
  const activePage: DemoPageKey = normalizeDemoPage(page);
  const go = useRouteTransition();
  const reduced = useReducedMotionPref();
  const { scrollTo } = useLenisScroll();
  const [preloaderDone, setPreloaderDone] = useState(reduced);
  const [counter, setCounter] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPreviewIdx, setMenuPreviewIdx] = useState(0);
  const [expandedService, setExpandedService] = useState<string>("makeup");
  const [hoveredServiceIdx, setHoveredServiceIdx] = useState<number | null>(null);
  const [cursorXY, setCursorXY] = useState({ x: 0, y: 0 });
  const [activePriceTab, setActivePriceTab] = useState(0);
  const [quizOpen, setQuizOpen] = useState(false);
  const [selectedBookingService, setSelectedBookingService] = useState<string | undefined>();
  const [lightboxItem, setLightboxItem] = useState<{ title: string; caption: string; image?: string } | null>(null);
  const lookbookTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reduced) {
      setPreloaderDone(true);
      return;
    }
    const start = performance.now();
    const duration = 750;
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setCounter(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(step);
      else setTimeout(() => setPreloaderDone(true), 160);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigatePage = (next: DemoPageKey, anchor?: string) => {
    setMenuOpen(false);
    const target = next === "home" ? "/beauty" : `/beauty/${next}`;
    go(target);
    window.setTimeout(() => {
      if (anchor) scrollTo(anchor, -80);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }, 60);
  };

  const jumpTo = (id: string) => {
    if (activePage !== "home") {
      navigatePage("home", id);
      return;
    }
    setMenuOpen(false);
    scrollTo(id, -80);
  };

  const navItems: { label: string; page: DemoPageKey }[] = [
    { label: "خانه", page: "home" },
    { label: "فهرست خدمات", page: "shop" },
    { label: "درباره آتلیه", page: "about" },
    { label: "تماس و رزرو", page: "contact" },
  ];

  const metaByPage: Record<DemoPageKey, { title: string; desc: string }> = {
    home: {
      title: `${BEAUTY_CONFIG.brand.name} | ${BEAUTY_CONFIG.brand.tagline}`,
      desc: BEAUTY_CONFIG.brand.description,
    },
    shop: {
      title: `خدمات تخصصی و تعرفه عروس | ${BEAUTY_CONFIG.brand.name}`,
      desc: "مشاهده کامل تعرفه خدمات میکاپ، رنگ و لایت، فیشیال تخصصی و پکیج عروس.",
    },
    about: {
      title: `درباره آتلیه و تیم هنرمندان | ${BEAUTY_CONFIG.brand.name}`,
      desc: "آشنایی با داستان خانه زیبایی آرکا، تیم میکاپ‌آرتیست‌ها و لوک‌بوک اجراها.",
    },
    contact: {
      title: `تماس و رزرو وقت حضوری | ${BEAUTY_CONFIG.brand.name}`,
      desc: `رزرو آنلاین نوبت و نشانی حضوری ${BEAUTY_CONFIG.brand.name}: ${BEAUTY_CONFIG.brand.address}`,
    },
  };

  const galleryItems = [
    {
      id: "g1",
      title: "شینیون مجسمه‌ای رز",
      caption: "اجرای آیدا سپهری · کالکشن بهار",
      image: BEAUTY_CONFIG.media.heroPortrait,
      bg: "#E8546B",
      size: "md:col-span-5 aspect-[3/4]",
    },
    {
      id: "g2",
      title: "اتاق اسپا و سرم‌های گیاهی",
      caption: "تراپی پوست شیشه‌ای در آتلیه فرشته",
      image: BEAUTY_CONFIG.media.lookbookAtelier,
      bg: "#8A9A6B",
      size: "md:col-span-7 aspect-[4/3]",
    },
    {
      id: "g3",
      title: "پالت سایه زردآلویی و مرجانی",
      caption: "میکاپ ادیتوریال مهتا کریمی",
      bg: "#F6A87C",
      size: "md:col-span-4 aspect-square",
    },
    {
      id: "g4",
      title: "گواشا و ماساژ لیفت صورت",
      caption: "آماده‌سازی ۴۵ دقیقه‌ای پیش از میکاپ",
      bg: "#1A0F14",
      size: "md:col-span-4 aspect-square",
    },
    {
      id: "g5",
      title: "نورپردازی استودیویی عروس",
      caption: "تست ماندگاری زیر فلاش دوربین",
      bg: "#E8546B",
      size: "md:col-span-4 aspect-square",
    },
  ];

  return (
    <div className="beauty-theme min-h-screen relative overflow-x-hidden pb-20 sm:pb-0">
      <RouteMeta
        title={metaByPage[activePage].title}
        description={metaByPage[activePage].desc}
        schemaType="BeautySalon"
        schemaData={{
          telephone: BEAUTY_CONFIG.brand.phone,
          address: BEAUTY_CONFIG.brand.address,
        }}
      />
      <CustomCursor accentColor="#E8546B" />
      <BackToArkaPill className="bg-[#1A0F14] text-[#F4EBDD] border-[#E8546B]/40" />

      {/* Preloader */}
      {!preloaderDone ? (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[9998] bg-[#1A0F14] text-[#F4EBDD] flex flex-col items-center justify-center p-8"
        >
          <div className="w-24 h-32 beauty-arch bg-[#E8546B] mb-6 animate-pulse" />
          <p className="font-beauty-display text-4xl tracking-wide">{BEAUTY_CONFIG.brand.name}</p>
          <p className="mt-3 text-sm tabular-nums text-[#F6A87C]">{toFa(counter)}٪</p>
        </div>
      ) : null}

      {/* Sticky Pill Nav (3-zone contract) */}
      <header className="sticky top-3 z-50 px-4 md:px-8 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto transition-all duration-300 rounded-full border border-[#1A0F14]/15 bg-[#F4EBDD]/90 backdrop-blur-md flex items-center justify-between gap-6 px-5 ${
            scrolled ? "max-w-3xl py-2.5 shadow-lg" : "max-w-[1320px] py-3.5"
          }`}
        >
          <button
            type="button"
            onClick={() => navigatePage("home")}
            className="font-beauty-display text-xl md:text-2xl text-[#1A0F14] whitespace-nowrap shrink-0"
          >
            {BEAUTY_CONFIG.brand.shortName}
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#1A0F14]">
            {navItems.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => navigatePage(item.page)}
                className={`transition-colors whitespace-nowrap shrink-0 ${
                  activePage === item.page ? "text-[#E8546B] font-bold" : "hover:text-[#E8546B]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setQuizOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E8546B] text-white text-xs font-bold hover:opacity-90 whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>استایل‌یاب</span>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="باز کردن منوی کامل"
              className="w-10 h-10 rounded-full border border-[#1A0F14]/20 flex items-center justify-center hover:bg-[#1A0F14] hover:text-[#F4EBDD] transition-colors"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Overlay Menu with Hover Preview */}
      {menuOpen ? (
        <div className="fixed inset-0 z-[9991] bg-[#1A0F14] text-[#F4EBDD] p-6 md:p-12 flex flex-col justify-between overflow-y-auto">
          <div className="flex items-center justify-between">
            <span className="font-beauty-display text-2xl text-[#F6A87C]">{BEAUTY_CONFIG.brand.name}</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="بستن منو"
              className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-center my-auto py-6">
            <div className="md:col-span-7 flex flex-col gap-3">
              {[
                { label: "خانه و داستان", page: "home" as DemoPageKey },
                { label: "فهرست خدمات آتلیه", page: "shop" as DemoPageKey },
                { label: "درباره آتلیه و هنرمندان", page: "about" as DemoPageKey },
                { label: "تماس و رزرو نوبت", page: "contact" as DemoPageKey },
              ].map((link, idx) => (
                <button
                  key={link.page}
                  type="button"
                  onMouseEnter={() => setMenuPreviewIdx(idx)}
                  onClick={() => navigatePage(link.page)}
                  className="text-right font-beauty-display text-4xl sm:text-5xl md:text-6xl hover:text-[#E8546B] transition-colors py-1"
                >
                  {link.label}
                </button>
              ))}
            </div>
            <div className="hidden md:block md:col-span-5">
              <div className="aspect-[3/4] max-w-sm mx-auto beauty-arch overflow-hidden border-2 border-[#F6A87C]/40">
                <SafeImage
                  src={menuPreviewIdx % 2 === 0 ? BEAUTY_CONFIG.media.heroPortrait : BEAUTY_CONFIG.media.lookbookAtelier}
                  alt="پیش‌نمایش آتلیه آرکا"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#F4EBDD]/70 border-t border-white/10 pt-5">
            <span>{BEAUTY_CONFIG.brand.address}</span>
            <span>{BEAUTY_CONFIG.brand.phone} · {BEAUTY_CONFIG.brand.instagram}</span>
          </div>
        </div>
      ) : null}

      {activePage === "home" ? (
      <>
      {/* HERO SECTION */}
      <section id="beauty-hero" className="max-w-[1360px] mx-auto px-5 md:px-10 pt-8 md:pt-12 pb-16 relative">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-bold mb-6">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 fill-[#E8546B] text-[#E8546B]" />
            <span>{BEAUTY_CONFIG.brand.rating}</span>
          </div>
          <span className="font-latin-serif italic text-base opacity-75">
            {BEAUTY_CONFIG.brand.latinSubtitle}
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 relative z-10">
            <div className="inline-block -rotate-2 bg-[#F6A87C] text-[#1A0F14] px-3.5 py-1.5 rounded-full text-xs font-bold mb-5">
              کالکشن بهار و تابستان ۱۴۰۵
            </div>

            <KineticText
              as="h1"
              text={BEAUTY_CONFIG.brand.tagline}
              className="font-beauty-display text-[17vw] sm:text-[13vw] lg:text-[7.2rem] leading-[0.88] text-[#1A0F14] text-balance"
            />

            <p className="mt-6 text-base md:text-lg max-w-xl leading-relaxed text-[#1A0F14]/85">
              {BEAUTY_CONFIG.brand.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <button
                  type="button"
                  onClick={() => jumpTo("#beauty-booking")}
                  className="group px-7 py-4 rounded-full bg-[#1A0F14] text-[#F4EBDD] font-bold text-sm inline-flex items-center gap-2.5 hover:bg-[#E8546B] transition-colors"
                >
                  <span>رزرو نوبت آنلاین</span>
                  <ArrowUpLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-0.5" />
                </button>
              </Magnetic>
              <button
                type="button"
                onClick={() => setQuizOpen(true)}
                className="px-6 py-4 rounded-full border-2 border-[#1A0F14] font-bold text-sm hover:bg-[#1A0F14]/5 transition-colors"
              >
                کشف استایل شخصی (استایل‌یاب)
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            {/* Arched Hero Image */}
            <div className="relative mx-auto max-w-[440px]">
              <div className="aspect-[3/4] beauty-arch overflow-hidden border-[3px] border-[#1A0F14] shadow-2xl bg-[#F6A87C]/20">
                <SafeImage
                  src={BEAUTY_CONFIG.media.heroPortrait}
                  alt="پرتره ادیتوریال خانه زیبایی آرکا"
                  className="w-full h-full"
                />
              </div>

              {/* Rotated Sticker */}
              <div className="absolute -right-4 top-12 rotate-6 bg-[#8A9A6B] text-white px-4 py-2 rounded-2xl text-xs font-bold shadow-lg border border-[#1A0F14]">
                پوست شیشه‌ای · بدون فیلتر
              </div>

              {/* Spinning Circular Badge */}
              <button
                type="button"
                onClick={() => jumpTo("#beauty-booking")}
                aria-label="رزرو سریع نوبت"
                className="absolute -left-3 -bottom-4 w-28 h-28 rounded-full bg-[#E8546B] text-white flex items-center justify-center shadow-xl border-2 border-[#1A0F14] hover:scale-105 transition-transform"
              >
                <svg viewBox="0 0 100 100" className="w-24 h-24 animate-[spin_14s_linear_infinite]">
                  <defs>
                    <path id="beautyCirclePath" d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
                  </defs>
                  <text fill="currentColor" fontSize="9.5" fontWeight="700">
                    <textPath href="#beautyCirclePath">
                      رزرو نوبت • خانه زیبایی آرکا • رزرو نوبت •
                    </textPath>
                  </text>
                </svg>
                <CalendarCheck className="w-6 h-6 absolute" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Angled Tilted Marquee Ribbon */}
      <div className="relative my-6 -rotate-1 bg-[#1A0F14] text-[#F4EBDD] py-3.5 border-y-2 border-[#E8546B]">
        <Marquee items={BEAUTY_CONFIG.marqueeItems} itemClassName="text-sm font-bold" />
      </div>

      {/* STORIES RAIL */}
      <section className="max-w-[1360px] mx-auto px-5 md:px-10 py-12">
        <StoriesRail
          highlights={BEAUTY_CONFIG.stories}
          heading="پشت‌صحنه آرکا"
          subheading="تغییرات واقعی، نکته‌های مراقبتی و پیشنهادهای فصلی آتلیه"
          theme="light"
          onAction={() => jumpTo("#beauty-booking")}
        />
      </section>

      {/* SERVICES IMMERSIVE INDEX */}
      <section
        id="beauty-services"
        className="bg-[#1A0F14] text-[#F4EBDD] py-16 md:py-24 relative overflow-hidden"
        onMouseMove={(e) => setCursorXY({ x: e.clientX, y: e.clientY })}
      >
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs text-[#F6A87C] font-bold mb-2">فهرست تخصصی آتلیه</p>
              <SplitText as="h2" text="خدماتی با امضای هنرمندان آرکا" className="font-beauty-display text-4xl md:text-6xl" />
            </div>
            <p className="text-xs text-[#F4EBDD]/70 max-w-xs">
              برای مشاهده زیرمجموعه خدمات و تعرفه‌ها روی هر بخش کلیک کنید.
            </p>
          </div>

          <div className="divide-y divide-white/15 border-y border-white/15">
            {BEAUTY_CONFIG.servicesIndex.map((srv, idx) => {
              const isOpen = expandedService === srv.id;
              return (
                <div
                  key={srv.id}
                  onMouseEnter={() => setHoveredServiceIdx(idx)}
                  onMouseLeave={() => setHoveredServiceIdx(null)}
                  className="py-6 md:py-8 transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedService(isOpen ? "" : srv.id)}
                    className="w-full flex flex-col md:flex-row md:items-center justify-between gap-4 text-right group"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-mono-tech text-[#F6A87C] tabular-nums">
                        {toFa(String(idx + 1).padStart(2, "0"))}
                      </span>
                      <h3 className="font-beauty-display text-3xl sm:text-5xl md:text-6xl group-hover:text-[#E8546B] transition-colors">
                        {srv.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-6 text-xs md:text-sm text-[#F4EBDD]/80">
                      <span className="font-latin-serif italic text-base">{srv.english}</span>
                      <span className="tabular-nums font-bold text-[#F6A87C]">
                        از {formatToman(srv.startingPrice)}
                      </span>
                    </div>
                  </button>

                  {isOpen ? (
                    <div className="mt-6 grid md:grid-cols-12 gap-6 pt-4">
                      <p className="md:col-span-5 text-sm text-[#F4EBDD]/80 leading-relaxed">
                        {srv.summary}
                      </p>
                      <div className="md:col-span-7 grid gap-2.5">
                        {srv.subServices.map((sub) => (
                          <div
                            key={sub.name}
                            className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white/5 border border-white/10"
                          >
                            <div>
                              <p className="font-bold text-sm">{sub.name}</p>
                              <p className="text-xs text-[#F4EBDD]/60 mt-0.5">مدت زمان: {sub.duration}</p>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-bold text-[#F6A87C] tabular-nums">
                                {formatToman(sub.price)}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedBookingService(srv.title);
                                  jumpTo("#beauty-booking");
                                }}
                                className="px-3.5 py-2 rounded-full bg-[#E8546B] text-white text-xs font-bold"
                              >
                                رزرو
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop Cursor-Following Preview Card */}
        {hoveredServiceIdx !== null && !reduced ? (
          <div
            aria-hidden="true"
            className="hidden lg:block fixed z-40 pointer-events-none w-52 h-64 beauty-arch overflow-hidden border-2 border-[#F6A87C] shadow-2xl transition-opacity duration-200"
            style={{
              left: cursorXY.x + 24,
              top: cursorXY.y - 120,
            }}
          >
            <img
              src={
                hoveredServiceIdx % 2 === 0
                  ? BEAUTY_CONFIG.media.heroPortrait
                  : BEAUTY_CONFIG.media.lookbookAtelier
              }
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        ) : null}
      </section>

      {/* LOOKBOOK HORIZONTAL CHAPTER WITH BEFORE/AFTER DRAG REVEALS */}
      <section id="beauty-lookbook" className="py-16 md:py-24 bg-[#F4EBDD] border-b border-[#1A0F14]/15">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold text-[#E8546B] mb-2">فصل لوک‌بوک · مقایسه تعاملی</p>
              <SplitText as="h2" text="پیش و پس از لمس هنرمندان ما" className="font-beauty-display text-4xl md:text-5xl" />
            </div>
            <p className="text-xs opacity-75">دسته وسط هر کارت را به چپ و راست بکشید.</p>
          </div>

          <div
            ref={lookbookTrackRef}
            className="flex gap-6 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory"
          >
            {BEAUTY_CONFIG.lookbookSlides.map((slide) => (
              <div
                key={slide.id}
                className="min-w-[88vw] sm:min-w-[440px] lg:min-w-[420px] snap-start bg-white rounded-[32px] p-5 border border-[#1A0F14]/15 space-y-4"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold">{slide.title}</span>
                  <span className="opacity-70">اجرا: {slide.artist}</span>
                </div>
                <BeforeAfterSlider
                  beforeTitle={slide.beforeTitle}
                  afterTitle={slide.afterTitle}
                  beforeNote={slide.beforeNote}
                  afterNote={slide.afterNote}
                  palette={slide.palette}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS STICKY STACKING CARDS */}
      <section className="py-16 md:py-24 max-w-[1160px] mx-auto px-5 md:px-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold text-[#8A9A6B] mb-2">آیین چهارمرحله‌ای آتلیه</p>
          <h2 className="font-beauty-display text-4xl md:text-5xl">از لحظه ورود تا درخشش نهایی</h2>
        </div>
        <div className="space-y-6">
          {BEAUTY_CONFIG.processSteps.map((step, idx) => (
            <div
              key={step.step}
              className="sticky top-24 rounded-[32px] p-8 md:p-10 shadow-xl border border-[#1A0F14]/15 transition-transform"
              style={{
                backgroundColor: step.bg,
                color: step.fg,
                transform: idx % 2 === 0 ? "rotate(-0.6deg)" : "rotate(0.6deg)",
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="font-beauty-display text-5xl opacity-75">{step.step}</span>
                <div className="max-w-xl">
                  <h3 className="text-2xl md:text-3xl font-black mb-2">{step.title}</h3>
                  <p className="text-sm md:text-base opacity-90 leading-relaxed">{step.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM OVERLAPPING COLLAGE */}
      <section className="py-16 bg-[#E8546B] text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <h2 className="font-beauty-display text-4xl md:text-6xl">تیم خلاق آرکا</h2>
            <p className="text-sm text-white/85 max-w-md">
              سه متخصص هم‌فکر که زیبایی را نه کپی از فیلترها، بلکه شناخت نور و شخصیت هر چهره می‌دانند.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {BEAUTY_CONFIG.team.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 0.08}>
                <div className="group bg-[#1A0F14] text-[#F4EBDD] rounded-[30px] p-6 border-2 border-[#1A0F14] hover:-translate-y-2 transition-transform">
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center font-beauty-display text-2xl text-white border-2 border-white/25"
                      style={{ backgroundColor: member.accent }}
                    >
                      {member.initials}
                    </div>
                    <span className="text-xs text-[#F6A87C]">{member.experience}</span>
                  </div>
                  <h3 className="text-xl font-black">{member.name}</h3>
                  <p className="text-xs text-[#F4EBDD]/70 mt-1">{member.role}</p>
                  <p className="mt-4 pt-4 border-t border-white/15 text-sm leading-relaxed text-[#F4EBDD]/90">
                    «{member.quote}»
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRICE MENU + BRIDAL TICKET */}
      <section id="beauty-pricing" className="py-16 md:py-24 max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-beauty-display text-4xl md:text-5xl">منوی شفاف تعرفه‌ها</h2>
            <div className="flex flex-wrap gap-2">
              {BEAUTY_CONFIG.servicesIndex.map((cat, idx) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActivePriceTab(idx)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                    activePriceTab === idx
                      ? "bg-[#1A0F14] text-[#F4EBDD]"
                      : "bg-white border border-[#1A0F14]/15 hover:border-[#1A0F14]/40"
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            <div className="bg-white rounded-[28px] border border-[#1A0F14]/15 divide-y divide-[#1A0F14]/10">
              {BEAUTY_CONFIG.servicesIndex[activePriceTab].subServices.map((item) => (
                <div key={item.name} className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-bold text-sm md:text-base">{item.name}</p>
                    <p className="text-xs opacity-65 mt-0.5">{item.duration}</p>
                  </div>
                  <span className="font-black text-sm md:text-base tabular-nums text-[#E8546B]">
                    {formatToman(item.price)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Oversized Highlighted Bridal Ticket */}
          <div className="lg:col-span-5">
            <div className="bg-[#1A0F14] text-[#F4EBDD] rounded-[32px] p-7 md:p-8 border-2 border-[#E8546B] relative shadow-2xl">
              <div className="flex items-center justify-between text-xs text-[#F6A87C] pb-4 border-b border-dashed border-white/25">
                <span>بلیت اختصاصی عروس</span>
                <span className="font-latin-serif italic">{BEAUTY_CONFIG.bridalTicket.subtitle}</span>
              </div>
              <h3 className="font-beauty-display text-3xl md:text-4xl mt-5">
                {BEAUTY_CONFIG.bridalTicket.title}
              </h3>
              <p className="text-2xl font-black text-[#F6A87C] mt-3 tabular-nums">
                {formatToman(BEAUTY_CONFIG.bridalTicket.price)}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#F4EBDD]/85">
                {BEAUTY_CONFIG.bridalTicket.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <span className="text-[#E8546B] font-bold">✦</span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  setSelectedBookingService(BEAUTY_CONFIG.bridalTicket.title);
                  jumpTo("#beauty-booking");
                }}
                className="mt-7 w-full py-3.5 rounded-full bg-[#E8546B] text-white font-bold text-sm hover:opacity-90"
              >
                رزرو مشاوره پکیج عروس
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY + GROUNDING TRENDS */}
      <section className="py-14 max-w-[1360px] mx-auto px-5 md:px-10 space-y-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-[#8A9A6B] mb-2">گالری آتلیه</p>
            <h2 className="font-beauty-display text-4xl md:text-5xl">قاب‌های منتخب زیبایی</h2>
          </div>
          <p className="text-xs opacity-70">برای بزرگ‌نمایی روی هر قاب کلیک کنید.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {galleryItems.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setLightboxItem(g)}
              data-cursor="view"
              className={`${g.size} rounded-[28px] overflow-hidden border border-[#1A0F14]/15 text-right relative group`}
              style={{ backgroundColor: g.bg }}
            >
              {g.image ? (
                <SafeImage src={g.image} alt={g.title} className="w-full h-full group-hover:scale-105 transition-transform duration-500" />
              ) : (
                <div className="w-full h-full p-6 flex flex-col justify-between text-white">
                  <span className="font-latin-serif italic text-sm opacity-75">Arka Atelier</span>
                  <span className="font-beauty-display text-2xl">{g.title}</span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                <p className="font-bold text-sm">{g.title}</p>
                <p className="text-[11px] opacity-75">{g.caption}</p>
              </div>
            </button>
          ))}
        </div>

        <SearchGroundingWidget
          domain="beauty"
          title="پایش زنده ترندهای آرایش و مراقبت پوست"
          subtitle="به‌روزترین ترندهای فصل را با جستجوی زنده از منابع مد و زیبایی بررسی کنید"
          suggestions={[
            "ترندهای میکاپ طبیعی و پوست شیشه‌ای ۲۰۲۶",
            "رنگ موی محبوب بهار و تابستان امسال",
            "بهترین روتین آبرسانی پوست پیش از میکاپ",
          ]}
          containerClass="bg-[#1A0F14] text-[#F4EBDD] border border-[#E8546B]/30"
          buttonClass="bg-[#E8546B] text-white"
          accentTextClass="text-[#F6A87C]"
        />
      </section>

      {/* DRAGGABLE TESTIMONIALS BOARD */}
      <section className="py-16 bg-[#F6A87C]/35 border-y border-[#1A0F14]/15 overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="font-beauty-display text-4xl md:text-5xl">یادداشت‌های روی تخته آتلیه</h2>
            <span className="text-xs font-bold opacity-75">کارت‌ها را می‌توانید با ماوس یا لمس جابه‌جا کنید</span>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {BEAUTY_CONFIG.testimonials.map((t) => (
              <motion.div
                key={t.id}
                drag={!reduced}
                dragConstraints={{ left: -30, right: 30, top: -20, bottom: 20 }}
                data-cursor="drag"
                style={{ rotate: t.tilt }}
                className="bg-white rounded-3xl p-6 border-2 border-[#1A0F14] shadow-lg cursor-grab active:cursor-grabbing"
              >
                <p className="text-sm leading-relaxed text-[#1A0F14]/90">«{t.text}»</p>
                <div className="mt-5 pt-4 border-t border-[#1A0F14]/10 flex items-center justify-between text-xs font-bold">
                  <span>{t.name}</span>
                  <span className="text-[#E8546B]">{t.service}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STYLE FINDER BANNER + FAQ + BOOKING */}
      <section id="beauty-booking" className="py-16 md:py-24 max-w-[1360px] mx-auto px-5 md:px-10 space-y-16">
        <div className="rounded-[36px] bg-[#8A9A6B] text-white p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold opacity-85 mb-2">هنوز مطمئن نیستید کدام مدل برایتان بهتر است؟</p>
            <h3 className="font-beauty-display text-3xl md:text-5xl">آزمون ۶۰ ثانیه‌ای استایل‌یاب</h3>
          </div>
          <button
            type="button"
            onClick={() => setQuizOpen(true)}
            className="px-7 py-4 rounded-full bg-[#1A0F14] text-[#F4EBDD] font-bold text-sm hover:scale-105 transition-transform whitespace-nowrap"
          >
            شروع آزمون استایل‌یاب
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-beauty-display text-4xl">پرسش‌های پرتکرار</h2>
            <Accordion items={BEAUTY_CONFIG.faqs} borderClass="border-[#1A0F14]/15" itemBgClass="bg-white" />
          </div>
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-beauty-display text-4xl">رزرو آنلاین نوبت</h2>
            <BeautyBookingWizard preselectedService={selectedBookingService} />
          </div>
        </div>
      </section>
      </>
      ) : null}

      {activePage === "shop" ? (
        <main className="max-w-[1360px] mx-auto px-5 md:px-10 py-12 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1A0F14]/15 pb-6">
            <div>
              <p className="text-xs font-bold text-[#E8546B]">خدمات و پکیج‌های تخصصی</p>
              <h1 className="font-beauty-display text-4xl md:text-6xl text-[#1A0F14] mt-1">فهرست تعرفه‌ها و خدمات آتلیه</h1>
            </div>
            <button
              type="button"
              onClick={() => setQuizOpen(true)}
              className="px-5 py-2.5 rounded-full bg-[#E8546B] text-white text-xs font-bold self-start"
            >
              اجرای آزمون استایل‌یاب
            </button>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap gap-2">
                {BEAUTY_CONFIG.servicesIndex.map((cat, idx) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActivePriceTab(idx)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                      activePriceTab === idx
                        ? "bg-[#1A0F14] text-[#F4EBDD]"
                        : "bg-white border border-[#1A0F14]/15 hover:border-[#1A0F14]/40"
                    }`}
                  >
                    {cat.title}
                  </button>
                ))}
              </div>

              <div className="bg-white rounded-[28px] border border-[#1A0F14]/15 divide-y divide-[#1A0F14]/10">
                {BEAUTY_CONFIG.servicesIndex[activePriceTab].subServices.map((item) => (
                  <div key={item.name} className="p-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-bold text-sm md:text-base">{item.name}</p>
                      <p className="text-xs opacity-65 mt-0.5">{item.duration}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-black text-sm md:text-base tabular-nums text-[#E8546B]">
                        {formatToman(item.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedBookingService(item.name);
                          navigatePage("contact");
                        }}
                        className="px-3.5 py-2 rounded-full bg-[#1A0F14] text-[#F4EBDD] text-xs font-bold"
                      >
                        رزرو
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#1A0F14] text-[#F4EBDD] rounded-[32px] p-7 md:p-8 border-2 border-[#E8546B] shadow-2xl">
                <p className="text-xs text-[#F6A87C] pb-3 border-b border-dashed border-white/25">بلیت اختصاصی عروس</p>
                <h2 className="font-beauty-display text-3xl mt-4">{BEAUTY_CONFIG.bridalTicket.title}</h2>
                <p className="text-2xl font-black text-[#F6A87C] mt-3 tabular-nums">
                  {formatToman(BEAUTY_CONFIG.bridalTicket.price)}
                </p>
                <ul className="mt-5 space-y-2 text-sm text-[#F4EBDD]/85">
                  {BEAUTY_CONFIG.bridalTicket.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <span className="text-[#E8546B] font-bold">✦</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBookingService(BEAUTY_CONFIG.bridalTicket.title);
                    navigatePage("contact");
                  }}
                  className="mt-6 w-full py-3.5 rounded-full bg-[#E8546B] text-white font-bold text-sm"
                >
                  رزرو پکیج عروس
                </button>
              </div>
            </div>
          </div>
        </main>
      ) : null}

      {activePage === "about" ? (
        <main className="max-w-[1360px] mx-auto px-5 md:px-10 py-12 space-y-14">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold text-[#E8546B]">درباره خانه زیبایی آرکا</p>
              <h1 className="font-beauty-display text-4xl md:text-6xl text-[#1A0F14] leading-tight">
                زیبایی به مثابه نور، بافت طبیعی و شخصیت فردی
              </h1>
              <p className="text-sm md:text-base text-[#1A0F14]/80 leading-relaxed">
                {BEAUTY_CONFIG.brand.description} آتلیه فرشته آرکا با نورپردازی طبیعی روز و کادر تخصصی، فضایی آرام و بدون شلوغی را برای مراقبت تخصصی از پوست، مو و زیبایی شما فراهم کرده است.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-[32px] overflow-hidden border-2 border-[#1A0F14]">
                <SafeImage src={BEAUTY_CONFIG.media.lookbookAtelier} alt="فضای داخلی آتلیه زیبایی آرکا" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {BEAUTY_CONFIG.team.map((member) => (
              <div key={member.id} className="bg-[#1A0F14] text-[#F4EBDD] rounded-[30px] p-6 border-2 border-[#1A0F14]">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center font-beauty-display text-xl text-white" style={{ backgroundColor: member.accent }}>
                    {member.initials}
                  </div>
                  <span className="text-xs text-[#F6A87C]">{member.experience}</span>
                </div>
                <h2 className="text-lg font-black">{member.name}</h2>
                <p className="text-xs text-[#F4EBDD]/70 mt-1">{member.role}</p>
                <p className="mt-4 pt-4 border-t border-white/15 text-sm leading-relaxed">«{member.quote}»</p>
              </div>
            ))}
          </div>
        </main>
      ) : null}

      {activePage === "contact" ? (
        <main className="max-w-[1360px] mx-auto px-5 md:px-10 py-12 space-y-12">
          <div>
            <p className="text-xs font-bold text-[#E8546B]">تماس و نوبت‌دهی آتلیه</p>
            <h1 className="font-beauty-display text-4xl md:text-5xl text-[#1A0F14] mt-1">ارتباط با خانه زیبایی آرکا</h1>
          </div>

          <DemoContactPanel
            brandName={BEAUTY_CONFIG.brand.name}
            phone={BEAUTY_CONFIG.brand.phone}
            address={BEAUTY_CONFIG.brand.address}
            hours={BEAUTY_CONFIG.brand.hours}
            instagram={BEAUTY_CONFIG.brand.instagram}
            topics={["رزرو پکیج عروس VIP", "مشاوره رنگ و ترمیم مو", "رزرو نوبت میکاپ و فیشیال", "همکاری و استخدام"]}
            theme={{
              surfaceClass: "bg-white rounded-[30px] border border-[#1A0F14]/15",
              inputClass: "rounded-xl bg-[#F4EBDD]/50 border border-[#1A0F14]/15 focus:border-[#E8546B] text-[#1A0F14]",
              buttonClass: "rounded-full bg-[#1A0F14] text-[#F4EBDD] hover:bg-[#E8546B] transition-colors",
              accentTextClass: "text-[#E8546B]",
              mutedTextClass: "text-[#1A0F14]/70",
            }}
          />

          <div className="space-y-5">
            <h2 className="font-beauty-display text-3xl">یا رزرو مستقیم تقویمی نوبت</h2>
            <BeautyBookingWizard preselectedService={selectedBookingService} />
          </div>
        </main>
      ) : null}

      {/* CONTACT + FOOTER */}
      <footer className="bg-[#1A0F14] text-[#F4EBDD] pt-16 pb-10 px-5 md:px-10">
        <div className="max-w-[1360px] mx-auto space-y-12">
          <div className="grid md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-4">
              <h3 className="font-beauty-display text-3xl text-[#F6A87C]">نشانی و ساعات پذیرش</h3>
              <p className="flex items-start gap-2.5 text-sm">
                <MapPin className="w-5 h-5 text-[#E8546B] shrink-0 mt-0.5" />
                <span>{BEAUTY_CONFIG.brand.address}</span>
              </p>
              <p className="text-sm text-[#F4EBDD]/75">{BEAUTY_CONFIG.brand.hours}</p>
              <div className="flex flex-wrap gap-4 pt-2 text-sm font-bold">
                <a href={`tel:${BEAUTY_CONFIG.brand.phone}`} className="inline-flex items-center gap-1.5 text-[#F6A87C]">
                  <Phone className="w-4 h-4" />
                  <span>{BEAUTY_CONFIG.brand.phone}</span>
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <Instagram className="w-4 h-4 text-[#E8546B]" />
                  <span>{BEAUTY_CONFIG.brand.instagram}</span>
                </span>
              </div>
            </div>

            <div className="md:col-span-2 space-y-2 text-xs">
              <p className="font-bold text-[#F6A87C] mb-2">صفحات آتلیه</p>
              <div className="flex flex-col items-start gap-1.5">
                {navItems.map((it) => (
                  <button
                    key={it.page}
                    type="button"
                    onClick={() => navigatePage(it.page)}
                    className="text-[#F4EBDD]/80 hover:text-[#E8546B] transition-colors"
                  >
                    {it.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Styled Vector Map */}
            <div className="md:col-span-5 h-56 rounded-[28px] bg-[#26161D] border border-white/15 p-5 relative overflow-hidden flex items-end">
              <svg viewBox="0 0 400 180" className="absolute inset-0 w-full h-full opacity-35">
                <path d="M 0,40 Q 140,80 400,30" fill="none" stroke="#F6A87C" strokeWidth="3" />
                <path d="M 40,180 Q 180,90 360,150" fill="none" stroke="#E8546B" strokeWidth="2.5" />
                <path d="M 190,0 L 210,180" fill="none" stroke="#8A9A6B" strokeWidth="2" />
                <circle cx="202" cy="88" r="14" fill="#E8546B" />
              </svg>
              <div className="relative z-10 bg-[#1A0F14]/90 px-4 py-2.5 rounded-xl border border-white/15 text-xs font-bold">
                تهران · فرشته · پلاک ۱۸ (جای پارک اختصاصی مراجعین)
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center">
            <p className="font-beauty-display text-[14vw] md:text-[8.5rem] leading-none text-[#F4EBDD]/90 hover:text-[#E8546B] transition-colors select-none">
              {BEAUTY_CONFIG.brand.name}
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp (Desktop) */}
      <a
        href={`https://wa.me/${BEAUTY_CONFIG.brand.whatsappPhone}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="گفت‌وگو در واتساپ"
        className="hidden sm:flex fixed bottom-4 right-4 z-[9900] w-12 h-12 rounded-full bg-[#25D366] text-white items-center justify-center shadow-xl hover:scale-105 transition-transform"
      >
        <MessageCircle className="w-5 h-5" />
      </a>

      {/* Mobile Compact Sticky Bar (< 15% viewport height) */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-[9900] bg-[#1A0F14] text-[#F4EBDD] border-t border-white/15 px-4 py-2.5 flex items-center justify-between gap-3">
        <a
          href={`tel:${BEAUTY_CONFIG.brand.phone}`}
          className="flex-1 py-2.5 rounded-full border border-white/25 text-xs font-bold text-center"
        >
          تماس سریع
        </a>
        <button
          type="button"
          onClick={() => jumpTo("#beauty-booking")}
          className="flex-1 py-2.5 rounded-full bg-[#E8546B] text-white text-xs font-bold text-center"
        >
          رزرو نوبت
        </button>
      </div>

      <StyleFinderModal
        open={quizOpen}
        onClose={() => setQuizOpen(false)}
        onBookService={(srv) => {
          setSelectedBookingService(srv);
          jumpTo("#beauty-booking");
        }}
      />

      <Lightbox
        open={Boolean(lightboxItem)}
        onClose={() => setLightboxItem(null)}
        title={lightboxItem?.title || ""}
        caption={lightboxItem?.caption}
        image={lightboxItem?.image}
      >
        <div className="p-12 text-center font-beauty-display text-4xl text-[#F6A87C]">
          {lightboxItem?.title}
        </div>
      </Lightbox>
    </div>
  );
}
