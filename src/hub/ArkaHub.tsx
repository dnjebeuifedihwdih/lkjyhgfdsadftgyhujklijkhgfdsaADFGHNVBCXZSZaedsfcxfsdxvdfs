import React, { useState } from "react";
import { ArrowUpLeft, CheckCircle2, Download, FileJson, Layers, Loader2, Sparkles } from "lucide-react";
import { CustomCursor } from "../shared/motion/CustomCursor";
import { KineticText, Magnetic, Marquee, Reveal, SplitText } from "../shared/motion/MotionPrimitives";
import { Drawer, RouteMeta, useRouteTransition } from "../shared/components/UiPrimitives";
import { toFa } from "../shared/utils/persian";

interface BrandWorld {
  id: string;
  route: string;
  title: string;
  navLabel: string;
  subtitle: string;
  englishTag: string;
  styleLabel: string;
  palette: {
    bg: string;
    fg: string;
    accent: string;
    secondary: string;
    arrowInk?: string;
  };
  spanClass: string;
  summary: string;
}

const BRAND_WORLDS: BrandWorld[] = [
  {
    id: "beauty",
    route: "/beauty",
    title: "خانه زیبایی آرکا",
    navLabel: "زیبایی",
    subtitle: "مجله مد زنده و آتلیه زیبایی معاصر",
    englishTag: "Pop Atelier · 01",
    styleLabel: "مدرن · ادیتوریال",
    palette: {
      bg: "#F4EBDD",
      fg: "#1A0F14",
      accent: "#E8546B",
      secondary: "#F6A87C",
    },
    spanClass: "lg:col-span-7 lg:row-span-2",
    summary: "تایپوگرافی غول‌پیکر، قاب‌های قوس‌دار، مقایسه قبل و بعد، استایل‌یاب تعاملی و رزرو نوبت در لحظه.",
  },
  {
    id: "gold",
    route: "/gold",
    title: "طلا و جواهری آرکا",
    navLabel: "طلا و جواهر",
    subtitle: "تالار موزه‌ای و زرگری اصیل ایرانی",
    englishTag: "Royal Maison · 02",
    styleLabel: "معماری لاجوردی · قاب خط‌چین طلا",
    palette: {
      bg: "#081C26",
      fg: "#F5EFE2",
      accent: "#C9A24B",
      secondary: "#2BA8A0",
      arrowInk: "#081C26",
    },
    spanClass: "lg:col-span-5 lg:row-span-1",
    summary: "تابلوی لحظه‌ای نرخ طلا، جدول رسمی تفکیک فاکتور اتحادیه، شناسنامه آثار با تصویر واقعی و دفترچه پس‌انداز زرین.",
  },
  {
    id: "pharmacy",
    route: "/pharmacy",
    title: "داروخانه و کلینیک آرکا",
    navLabel: "داروخانه",
    subtitle: "پذیرش الکترونیک نسخه و مشاوره بالینی",
    englishTag: "Clinical Care · 03",
    styleLabel: "بالینی · دقیق و شفاف",
    palette: {
      bg: "#F7FAF9",
      fg: "#0A352C",
      accent: "#0F6E5B",
      secondary: "#E6F3EF",
    },
    spanClass: "lg:col-span-5 lg:row-span-1",
    summary: "میز پذیرش نسخه با کد رهگیری و بارگذاری عکس، کد IRC روی هر محصول، چت با داروساز مسئول فنی و یادآور دارو.",
  },
  {
    id: "digital",
    route: "/digital",
    title: "فروشگاه دیجیتال آرکا",
    navLabel: "دیجیتال",
    subtitle: "فروشگاه روشن و ساختارمند موبایل، لپ‌تاپ و گجت",
    englishTag: "Marketplace Store · 04",
    styleLabel: "سایدبار فیلتر · جدول مقایسه فنی",
    palette: {
      bg: "#F8FAFC",
      fg: "#0F172A",
      accent: "#1D4ED8",
      secondary: "#E2E8F0",
    },
    spanClass: "lg:col-span-6 lg:row-span-1",
    summary: "هدر جستجو محور، سایدبار فیلتر تخصصی برند و قیمت، جدول مقایسه فنی واقعی و ماشین‌حساب اقساط شفاف.",
  },
  {
    id: "cafe",
    route: "/cafe",
    title: "کافه و رُستری تخصصی آرکا",
    navLabel: "کافه و رُستری",
    subtitle: "نشریه برشته‌کاری روزانه و منوی چاپی کافه",
    englishTag: "Roastery Editorial · 05",
    styleLabel: "سبز جنگلی و کاغذ کتان",
    palette: {
      bg: "#FAF7F2",
      fg: "#243A2E",
      accent: "#3E271E",
      secondary: "#8C6239",
    },
    spanClass: "lg:col-span-6 lg:row-span-1",
    summary: "پاکت‌های دانه تک‌خاستگاه با شاخص نقطه‌ای طعم، منوی خط‌نقطه‌ای کافه و دستور دم‌آوری روی کاغذ کرافت.",
  },
  {
    id: "cosmetics",
    route: "/cosmetics",
    title: "آرکا بیوتی استور (لوازم آرایشی)",
    navLabel: "لوازم آرایشی",
    subtitle: "فروشگاه تخصصی آرایش، سرم‌های پوستی و عطر",
    englishTag: "Cosmetics Atelier · 06",
    styleLabel: "سفید خالص · سواچ رنگ زنده",
    palette: {
      bg: "#FFFFFF",
      fg: "#1A1416",
      accent: "#A93556",
      secondary: "#F7F4F1",
    },
    spanClass: "lg:col-span-6 lg:row-span-1",
    summary: "انتخاب شید و تناژ رنگ زنده روی هر محصول، روتین‌های سه‌مرحله‌ای مراقبت پوست با تخفیف ست و راهنمای ترکیبات فعال.",
  },
  {
    id: "liquid",
    route: "/liquid",
    title: "آرکا گلس استور (شیشه مایع)",
    navLabel: "لیکویید گلس",
    subtitle: "فروشگاه سخت‌افزار اپتیکی و آکوستیک شفاف",
    englishTag: "Refractive Glass · 07",
    styleLabel: "شیشه مایع نورشکن · نوار پایین موبایل",
    palette: {
      bg: "#EAF4FC",
      fg: "#08182B",
      accent: "#0284C7",
      secondary: "#06B6D4",
    },
    spanClass: "lg:col-span-6 lg:row-span-1",
    summary: "شیشه مایع با شکست نور واقعی SVG، آزمایشگاه ضریب شکست (IOR)، هدر معلق دسکتاپ و هدر اصلی پایین موبایل لیکویید گلس.",
  },
];

export default function ArkaHub() {
  const go = useRouteTransition();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [transitionColor, setTransitionColor] = useState<string | null>(null);
  const [orderDrawerOpen, setOrderDrawerOpen] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [orderForm, setOrderForm] = useState({ name: "", brand: "", phone: "", note: "" });
  const [wpDownloading, setWpDownloading] = useState(false);
  const [wpDownloadProgress, setWpDownloadProgress] = useState<string | null>(null);
  const [wpDownloadError, setWpDownloadError] = useState<string | null>(null);

  const triggerBlobSave = (bytes: Uint8Array, filename: string) => {
    const safeCopy = new Uint8Array(bytes.byteLength);
    safeCopy.set(bytes);
    const blob = new Blob([safeCopy], { type: "application/zip" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    window.setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1500);
  };

  const isValidZipBytes = (bytes: Uint8Array) =>
    bytes.byteLength > 1024 && bytes[0] === 0x50 && bytes[1] === 0x4b;

  const handleDownloadWpTheme = async () => {
    if (wpDownloading) return;
    setWpDownloading(true);
    setWpDownloadError(null);
    setWpDownloadProgress("در حال دریافت بسته کامل...");

    try {
      let finalBytes: Uint8Array | null = null;

      try {
        const res = await fetch("/api/export-wordpress-theme", {
          cache: "no-store",
          credentials: "same-origin",
        });
        const expectedHeader = Number(res.headers.get("X-Zip-Size") || res.headers.get("Content-Length") || 0);
        if (res.ok) {
          const buf = new Uint8Array(await res.arrayBuffer());
          const sizeMatches = !expectedHeader || buf.byteLength === expectedHeader;
          if (isValidZipBytes(buf) && sizeMatches) {
            finalBytes = buf;
          }
        }
      } catch {
        // Fallback to chunked download below
      }

      if (!finalBytes) {
        const infoRes = await fetch("/api/export-wordpress-theme/info", {
          cache: "no-store",
          credentials: "same-origin",
        });
        if (!infoRes.ok) {
          throw new Error("دریافت اطلاعات فایل قالب از سرور ناموفق بود.");
        }
        const { size } = (await infoRes.json()) as { size: number };
        if (!size || size <= 0) {
          throw new Error("حجم فایل قالب نامعتبر است.");
        }

        const chunkSize = 3 * 1024 * 1024;
        const combined = new Uint8Array(size);
        let offset = 0;

        while (offset < size) {
          const len = Math.min(chunkSize, size - offset);
          const pct = Math.min(99, Math.round((offset / size) * 100));
          setWpDownloadProgress(`در حال دریافت (${toFa(pct)}٪)...`);

          const partRes = await fetch(
            `/api/export-wordpress-theme?offset=${offset}&length=${len}`,
            { cache: "no-store", credentials: "same-origin" }
          );
          if (!partRes.ok) {
            throw new Error("خطا در دریافت بخشی از فایل نصبی قالب.");
          }
          const partBytes = new Uint8Array(await partRes.arrayBuffer());
          if (partBytes.byteLength === 0) {
            throw new Error("پاسخ خالی از سرور دریافت شد.");
          }
          combined.set(partBytes, offset);
          offset += partBytes.byteLength;
        }

        if (!isValidZipBytes(combined) || offset !== size) {
          throw new Error("فایل ZIP دریافت‌شده کامل نیست.");
        }
        finalBytes = combined;
      }

      triggerBlobSave(finalBytes, "arka-wp-theme.zip");
      const mb = (finalBytes.byteLength / (1024 * 1024)).toFixed(1);
      setWpDownloadProgress(`آماده شد (${toFa(mb)} مگابایت)`);
      window.setTimeout(() => setWpDownloadProgress(null), 4000);
    } catch (err) {
      setWpDownloadProgress(null);
      setWpDownloadError(
        err instanceof Error ? err.message : "خطا در دانلود فایل قالب وردپرس."
      );
    } finally {
      setWpDownloading(false);
    }
  };

  const handleEnterBrand = (world: BrandWorld) => {
    setTransitionColor(world.palette.accent);
    window.setTimeout(() => {
      go(world.route);
    }, 320);
  };

  return (
    <div className="min-h-screen bg-[#070709] text-[#FAFAFA] relative overflow-x-hidden selection:bg-white selection:text-black">
      <RouteMeta
        title="آرکا | هفت برند، هفت دنیای متفاوت"
        description="نمایشگاه تعاملی هفت وب‌سایت پرچم‌دار استودیو آرکا با صفحات مجزا، هدر و فوتر اختصاصی و سئو ایزوله در وردپرس و المنتور."
        schemaType="WebSite"
      />
      <CustomCursor accentColor="#FFFFFF" />

      {transitionColor ? (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[9999] transition-opacity duration-300 animate-pulse"
          style={{ backgroundColor: transitionColor }}
        />
      ) : null}

      {/* Minimal Editorial Header */}
      <header className="max-w-[1380px] mx-auto px-5 md:px-10 py-6 flex items-center justify-between gap-6 border-b border-white/10">
        <span className="text-xl font-black tracking-tight whitespace-nowrap shrink-0">
          آرکا
        </span>
        <nav className="hidden lg:flex items-center gap-6 text-sm text-zinc-400">
          {BRAND_WORLDS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => handleEnterBrand(b)}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {b.navLabel}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleDownloadWpTheme}
            disabled={wpDownloading}
            className="px-4 py-2.5 rounded-full bg-emerald-500 text-zinc-950 text-xs font-extrabold hover:bg-emerald-400 disabled:opacity-70 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {wpDownloading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>{wpDownloadProgress ?? "دانلود قالب وردپرس + المنتور"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setOrderSubmitted(false);
              setOrderDrawerOpen(true);
            }}
            className="hidden sm:inline-flex px-4 py-2.5 rounded-full bg-white text-black text-xs font-bold hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0"
          >
            سفارش طراحی اختصاصی
          </button>
        </div>
      </header>

      {/* Hero Kinetic Wordmark */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 pt-12 md:pt-20 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-400 mb-6">
          <span>استودیو تجربه وب آرکا</span>
          <span aria-hidden="true">·</span>
          <span className="font-latin-serif italic text-sm text-zinc-300">
            Seven Flagship Digital Worlds
          </span>
          <span aria-hidden="true">·</span>
          <span>نسخه نمایشگاهی {toFa(1405)}</span>
        </div>

        <KineticText
          as="h1"
          text="آرکا"
          className="font-beauty-display text-[24vw] sm:text-[18vw] lg:text-[13.5rem] leading-[0.82] tracking-tight text-white select-none"
        />

        <div className="mt-6 flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-white/10 pt-6">
          <SplitText
            as="p"
            text="هفت برند، هفت دنیای متفاوت"
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-white"
          />
          <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
            هر کدام از این هفت وب‌سایت دارای صفحات مجزا (خانه، فروشگاه، درباره ما و تماس با ما)، هدر و فوتر قابل ویرایش در المنتور و پایگاه‌داده و سئو کاملاً ایزوله است.
          </p>
        </div>
      </section>

      {/* Editorial Marquee */}
      <div className="border-y border-white/10 py-3 bg-white/[0.02] mb-12">
        <Marquee
          items={[
            "خانه زیبایی آرکا · Pop Atelier",
            "طلا و جواهری آرکا · Royal Maison",
            "داروخانه مدرن آرکا · Rounded Pill Header",
            "دیجیتال آرکا · Tech Marketplace",
            "کافه و رُستری آرکا · Roastery Editorial",
            "آرکا بیوتی استور · Cosmetics & Skincare",
            "آرکا گلس استور · Liquid Glass Store",
          ]}
          itemClassName="text-xs md:text-sm font-medium text-zinc-300"
        />
      </div>

      {/* 6 Asymmetric Interactive Cards */}
      <main className="max-w-[1380px] mx-auto px-5 md:px-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
          {BRAND_WORLDS.map((world, idx) => {
            const isHovered = hoveredId === world.id;
            return (
              <Reveal key={world.id} delay={idx * 0.05} className={world.spanClass}>
                <article
                  onMouseEnter={() => setHoveredId(world.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => handleEnterBrand(world)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleEnterBrand(world);
                    }
                  }}
                  data-cursor="enter"
                  className="group relative h-full min-h-[290px] md:min-h-[325px] rounded-[28px] overflow-hidden border border-white/10 cursor-pointer transition-all duration-500 flex flex-col justify-between p-6 md:p-8"
                  style={{
                    backgroundColor: world.palette.bg,
                    color: world.palette.fg,
                    transform: isHovered ? "translateY(-4px) scale(1.008)" : "translateY(0) scale(1)",
                  }}
                >
                  <BrandMiniPreview
                    worldId={world.id}
                    accent={world.palette.accent}
                    secondary={world.palette.secondary}
                    active={isHovered}
                  />

                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs opacity-75 mb-2">
                        <span>{toFa(String(idx + 1).padStart(2, "0"))}</span>
                        <span aria-hidden="true">/</span>
                        <span>{world.styleLabel}</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-black leading-tight">
                        {world.title}
                      </h2>
                      <p className="text-sm opacity-80 mt-1.5">{world.subtitle}</p>
                    </div>

                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-12"
                      style={{
                        backgroundColor: world.palette.accent,
                        color: world.palette.arrowInk ?? "#FFFFFF",
                      }}
                    >
                      <ArrowUpLeft className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="relative z-10 mt-10 pt-5 border-t border-current/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <p className="text-xs sm:text-sm opacity-85 max-w-md leading-relaxed">
                      {world.summary}
                    </p>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-latin-serif italic text-sm opacity-75">{world.englishTag}</span>
                      <span
                        className="px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap"
                        style={{
                          backgroundColor: world.palette.fg,
                          color: world.palette.bg,
                        }}
                      >
                        ورود به تجربه
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* WordPress + Elementor + WooCommerce Download Package Panel */}
        <section
          aria-label="بسته نصبی قالب وردپرس و المنتور آرکا"
          className="mt-10 rounded-[28px] border border-white/15 bg-gradient-to-l from-[#12161F] via-[#0E1117] to-[#0B0D12] p-6 md:p-9"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold border border-emerald-500/25">
                <Layers className="w-3.5 h-3.5" />
                <span>نسخه نصبی وردپرس · سازگار با المنتور و ووکامرس فارسی</span>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white">
                دانلود پکیج کامل قالب وردپرس آرکا پرو (.zip)
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                شامل ویجت‌های اختصاصی کانتینری «آرکا استودیو» در المنتور، قالب هدر و فوتر قابل ویرایش مجزا برای هر دمو، ایزولاسیون کامل محصولات ووکامرس و سئو هر برند و درون‌ریزی یک‌کلیکی صفحات خانه، فروشگاه، درباره ما و تماس با ما برای هر ۷ دمو.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
              <button
                type="button"
                onClick={handleDownloadWpTheme}
                disabled={wpDownloading}
                className="px-6 py-4 rounded-2xl bg-emerald-500 text-zinc-950 font-black text-sm hover:bg-emerald-400 disabled:opacity-70 transition-colors inline-flex items-center justify-center gap-2.5 whitespace-nowrap cursor-pointer"
              >
                {wpDownloading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
                <span>
                  {wpDownloadProgress ?? "دانلود فایل نصبی قالب (arka-wp-theme.zip)"}
                </span>
              </button>
              {wpDownloadError ? (
                <span className="text-xs text-rose-400 text-center lg:text-left">
                  {wpDownloadError}
                </span>
              ) : null}
              <span className="text-[11px] text-zinc-400 text-center lg:text-left">
                مسیر نصب: پیشخوان وردپرس ← نمایش ← پوسته‌ها ← بارگذاری پوسته
              </span>
            </div>
          </div>

          <div className="mt-7 pt-6 border-t border-white/10">
            <div className="text-xs font-bold text-zinc-300 mb-3 flex items-center gap-2">
              <FileJson className="w-4 h-4 text-emerald-400" />
              <span>یا دانلود مستقیم فایل JSON هر دمو برای بخش «الگوهای المنتور»:</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {BRAND_WORLDS.map((w) => (
                <a
                  key={w.id}
                  href={`/api/export-elementor-template/${w.id}`}
                  download={`arka-elementor-${w.id}.json`}
                  className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-zinc-200 transition-colors inline-flex items-center gap-2"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{w.navLabel} (.json)</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Hub Footer CTA */}
      <footer className="border-t border-white/10 bg-[#0B0B0F]">
        <div className="max-w-[1380px] mx-auto px-5 md:px-10 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="text-xs text-zinc-400 mb-2">آماده خلق هویت دیجیتال برند خود هستید؟</p>
            <h3 className="text-2xl md:text-4xl font-black text-white">
              سایت اختصاصی خودتان را سفارش دهید
            </h3>
          </div>
          <Magnetic>
            <button
              type="button"
              onClick={() => {
                setOrderSubmitted(false);
                setOrderDrawerOpen(true);
              }}
              className="px-7 py-4 rounded-full bg-white text-black font-bold text-sm hover:bg-zinc-200 transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" />
              <span>ثبت درخواست طراحی</span>
            </button>
          </Magnetic>
        </div>
      </footer>

      {/* Order Drawer */}
      <Drawer
        open={orderDrawerOpen}
        onClose={() => setOrderDrawerOpen(false)}
        title="سفارش طراحی وب‌سایت اختصاصی آرکا"
        className="bg-[#0E0E12] text-white"
      >
        {orderSubmitted ? (
          <div className="py-12 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h4 className="text-xl font-bold">درخواست شما با موفقیت ثبت شد</h4>
            <p className="text-sm text-zinc-400 leading-relaxed">
              تیم طراحی آرکا برای هماهنگی جلسه معرفی سبک برند {orderForm.brand || "شما"} با شماره {toFa(orderForm.phone)} تماس می‌گیرد.
            </p>
            <button
              type="button"
              onClick={() => setOrderDrawerOpen(false)}
              className="px-6 py-3 rounded-xl bg-white text-black font-bold text-sm"
            >
              بستن پنجره
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setOrderSubmitted(true);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">نام و نام خانوادگی</label>
              <input
                required
                type="text"
                value={orderForm.name}
                onChange={(e) => setOrderForm({ ...orderForm, name: e.target.value })}
                placeholder="مثال: مهسا رضایی"
                className="w-full h-11 px-4 rounded-xl bg-white/5 border border-white/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">نام کسب‌وکار و حوزه فعالیت</label>
              <input
                required
                type="text"
                value={orderForm.brand}
                onChange={(e) => setOrderForm({ ...orderForm, brand: e.target.value })}
                placeholder="مثال: فروشگاه لوازم آرایشی / کافه رُستری"
                className="w-full h-11 px-4 rounded-xl bg-white/5 border border-white/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">شماره تماس</label>
              <input
                required
                type="tel"
                value={orderForm.phone}
                onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                className="w-full h-11 px-4 rounded-xl bg-white/5 border border-white/15 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 mb-1.5">سبک مورد علاقه از بین شش نمونه آرکا</label>
              <textarea
                rows={3}
                value={orderForm.note}
                onChange={(e) => setOrderForm({ ...orderForm, note: e.target.value })}
                placeholder="توضیح کوتاه درباره اهداف وب‌سایت..."
                className="w-full p-3 rounded-xl bg-white/5 border border-white/15 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-white text-black font-bold text-sm hover:bg-zinc-200 transition-colors"
            >
              ارسال درخواست مشاوره
            </button>
          </form>
        )}
      </Drawer>
    </div>
  );
}

function BrandMiniPreview({
  worldId,
  accent,
  secondary,
  active,
}: {
  worldId: string;
  accent: string;
  secondary: string;
  active: boolean;
}) {
  if (worldId === "beauty") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-8 -bottom-10 w-56 h-72 rounded-t-full transition-transform duration-700 opacity-30"
          style={{
            background: `linear-gradient(180deg, ${accent}, ${secondary})`,
            transform: active ? "translateY(-10px) rotate(-4deg)" : "translateY(0) rotate(0deg)",
          }}
        />
        <svg viewBox="0 0 120 120" className="absolute left-6 top-6 w-20 h-20 opacity-25 animate-[spin_18s_linear_infinite]">
          <circle cx="60" cy="60" r="48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
        </svg>
      </div>
    );
  }

  if (worldId === "gold") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg viewBox="0 0 220 220" className="absolute -left-10 -bottom-10 w-64 h-64 opacity-25 transition-transform duration-700" style={{ transform: active ? "rotate(20deg) scale(1.06)" : "rotate(0deg)" }}>
          <circle cx="110" cy="110" r="85" fill="none" stroke={accent} strokeWidth="1.2" />
          <polygon points="110,20 135,85 200,110 135,135 110,200 85,135 20,110 85,85" fill="none" stroke={accent} strokeWidth="1" />
          <circle cx="110" cy="110" r="24" fill="none" stroke={secondary} strokeWidth="1.4" />
        </svg>
      </div>
    );
  }

  if (worldId === "pharmacy") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg viewBox="0 0 200 200" className="absolute -left-8 -bottom-8 w-56 h-56 opacity-25 transition-transform duration-500" style={{ transform: active ? "scale(1.08)" : "scale(1)" }}>
          <path d="M40,110 C30,60 80,25 135,45 C180,62 175,130 130,165 C85,195 50,155 40,110 Z" fill={accent} />
          <circle cx="145" cy="55" r="22" fill={secondary} />
        </svg>
      </div>
    );
  }

  if (worldId === "cafe") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg viewBox="0 0 220 220" className="absolute -left-8 -bottom-8 w-56 h-56 opacity-25 transition-transform duration-700" style={{ transform: active ? "translateY(-8px) scale(1.05)" : "translateY(0)" }}>
          <circle cx="110" cy="120" r="56" fill="none" stroke={accent} strokeWidth="2" />
          <circle cx="110" cy="120" r="34" fill="none" stroke={secondary} strokeWidth="1.5" strokeDasharray="5 5" />
          <path d="M95,55 Q110,35 100,20 M120,58 Q135,38 125,22" fill="none" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (worldId === "cosmetics") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg viewBox="0 0 240 160" className="absolute left-8 bottom-3 w-64 h-40 opacity-25 transition-transform duration-700 hidden sm:block" style={{ transform: active ? "translateY(-6px) scale(1.04)" : "translateY(0)" }}>
          <rect x="35" y="65" width="38" height="72" rx="4" fill="none" stroke={accent} strokeWidth="2" />
          <rect x="44" y="45" width="20" height="20" fill="none" stroke={accent} strokeWidth="1.5" />
          <path d="M47,45 L47,26 L61,18 L61,45 Z" fill={accent} fillOpacity="0.35" />
          <circle cx="130" cy="100" r="34" fill="none" stroke={accent} strokeWidth="1.8" />
          <circle cx="130" cy="100" r="22" fill={secondary} stroke={accent} strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (worldId === "liquid") {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -left-6 -bottom-6 w-52 h-52 rounded-full blur-2xl opacity-60 transition-transform duration-700"
          style={{
            background: `radial-gradient(circle, ${secondary}, transparent 70%)`,
            transform: active ? "scale(1.15)" : "scale(1)",
          }}
        />
        <div
          className="hidden sm:flex items-center gap-2 absolute left-6 bottom-6 px-4 py-2 rounded-full border border-white/90 shadow-lg backdrop-blur-xl transition-transform duration-500"
          style={{
            background: "rgba(255,255,255,0.68)",
            transform: active ? "translateY(-4px)" : "translateY(0)",
          }}
        >
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: accent }} />
          <span className="font-mono-tech text-[11px] font-bold" style={{ color: "#08182B" }}>
            Liquid Glass · IOR 1.52
          </span>
        </div>
      </div>
    );
  }

  // Light Digital Store Mini-Preview
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: `linear-gradient(to right, ${secondary} 1px, transparent 1px), linear-gradient(to bottom, ${secondary} 1px, transparent 1px)`,
          backgroundSize: "36px 36px",
        }}
      />
      <div
        className="absolute left-6 bottom-6 px-3.5 py-2 rounded-xl bg-white/90 border shadow-sm transition-transform duration-500 hidden sm:flex items-center gap-2"
        style={{
          borderColor: `${accent}40`,
          transform: active ? "translateX(-8px)" : "translateX(0)",
        }}
      >
        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: accent }} />
        <span className="font-mono-tech text-[11px] font-bold" style={{ color: accent }}>Daylight Studio UI</span>
      </div>
    </div>
  );
}
