import React, { useMemo, useState } from "react";
import {
  BadgeCheck,
  FileText,
  Lock,
  MapPin,
  MessageCircle,
  Mic,
  PhoneCall,
  Search,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import "./theme.css";
import { PHARMACY_CONFIG } from "./config";
import { PharmacyMiniApps } from "./components/PharmacyTools";
import { CartItem, PharmacistChatWidget, PharmacyCartDrawer, PrescriptionUploader } from "./components/PharmacyFlow";
import { CustomCursor } from "../../shared/motion/CustomCursor";
import { Reveal } from "../../shared/motion/MotionPrimitives";
import { StoriesRail } from "../../shared/components/Stories";
import { Accordion, BackToArkaPill, RouteMeta, SafeImage } from "../../shared/components/UiPrimitives";
import { SearchGroundingWidget } from "../../shared/components/SearchGroundingWidget";
import { formatToman, toFa } from "../../shared/utils/persian";
import { useLenisScroll } from "../../shared/motion/LenisProvider";

export default function PharmacySite() {
  const { scrollTo } = useLenisScroll();
  const [searchText, setSearchText] = useState("");
  const [voiceActive, setVoiceActive] = useState(false);
  const [activeCat, setActiveCat] = useState("همه");
  const [rxAttached, setRxAttached] = useState(false);
  const [rxNotice, setRxNotice] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [bounceId, setBounceId] = useState<string | null>(null);

  const hour = new Date().getHours();
  const isOpenNow = hour >= 8 && hour < 23;

  const suggestions = useMemo(() => {
    const q = searchText.trim();
    if (!q) return [];
    return PHARMACY_CONFIG.products.filter((p) => p.name.includes(q) || p.category.includes(q));
  }, [searchText]);

  const visibleProducts = useMemo(() => {
    return PHARMACY_CONFIG.products.filter((p) => {
      if (activeCat !== "همه" && p.category !== activeCat) return false;
      if (searchText.trim() && !p.name.includes(searchText.trim()) && !p.category.includes(searchText.trim())) {
        return false;
      }
      return true;
    });
  }, [activeCat, searchText]);

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleAddToCart = (product: (typeof PHARMACY_CONFIG.products)[number]) => {
    if (product.requiresRx && !rxAttached) {
      setRxNotice(`برای افزودن «${product.name}» ابتدا باید در میز پذیرش نسخه، تصویر یا کد رهگیری نسخه پزشک را ثبت کنید.`);
      scrollTo("#pharmacy-rx", -70);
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

  return (
    <div className="pharmacy-theme min-h-screen relative overflow-x-hidden pb-20 sm:pb-0">
      <RouteMeta
        title={`${PHARMACY_CONFIG.brand.name} | ${PHARMACY_CONFIG.brand.tagline}`}
        description={PHARMACY_CONFIG.brand.description}
        schemaType="Pharmacy"
        schemaData={{
          telephone: PHARMACY_CONFIG.brand.phone,
          address: PHARMACY_CONFIG.brand.address,
        }}
      />
      <CustomCursor accentColor="#0F6E5B" />
      <BackToArkaPill className="bg-[#0A352C] text-white border-white/25" />

      {/* Top Clinical License & Hotline Strip */}
      <div className="bg-[#0A352C] text-white py-2 px-4 text-xs">
        <div className="max-w-[1320px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#A7F3D0]">
              <BadgeCheck className="w-3.5 h-3.5" />
              <span>{isOpenNow ? "داروخانه باز و آماده پذیرش نسخه" : "شیفت شبانه آنلاین فعال"}</span>
            </span>
            <span aria-hidden="true" className="opacity-35">|</span>
            <span className="opacity-85">{PHARMACY_CONFIG.brand.licenseNo}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>اورژانس: {PHARMACY_CONFIG.brand.emergencyPhone}</span>
            <span aria-hidden="true" className="opacity-35">|</span>
            <span>خط مشاوره داروخانه: {PHARMACY_CONFIG.brand.phone}</span>
          </div>
        </div>
      </div>

      {/* Crisp Clinical Utility Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#0A352C]/12">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 py-3.5 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <a href="#/pharmacy" className="text-lg md:text-xl font-black text-[#0A352C] whitespace-nowrap shrink-0">
              {PHARMACY_CONFIG.brand.name}
            </a>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-[#0A352C]/80">
            <button type="button" onClick={() => scrollTo("#pharmacy-rx", -70)} className="hover:text-[#0F6E5B] whitespace-nowrap shrink-0">
              پذیرش نسخه
            </button>
            <button type="button" onClick={() => scrollTo("#pharmacy-catalog", -70)} className="hover:text-[#0F6E5B] whitespace-nowrap shrink-0">
              داروخانه و مکمل‌ها
            </button>
            <button type="button" onClick={() => scrollTo("#pharmacy-tools", -70)} className="hover:text-[#0F6E5B] whitespace-nowrap shrink-0">
              دستیار سلامت
            </button>
            <button type="button" onClick={() => scrollTo("#pharmacy-articles", -70)} className="hover:text-[#0F6E5B] whitespace-nowrap shrink-0">
              یادداشت‌های بالینی
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setChatOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0A352C]/20 text-xs font-bold text-[#0A352C] hover:bg-[#F7FAF9] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#0F6E5B]" />
              <span>مشاوره داروساز</span>
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="px-4 py-2 rounded-lg bg-[#0F6E5B] text-white text-xs font-bold inline-flex items-center gap-2 hover:bg-[#0A352C] transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>سبد سفارش ({toFa(totalCount)})</span>
            </button>
          </div>
        </div>
      </header>

      {/* CLINICAL HERO */}
      <section className="max-w-[1320px] mx-auto px-5 md:px-10 pt-10 pb-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E6F3EF] text-[#0A352C] text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-[#0F6E5B]" />
              <span>زیر نظر مستقیم {PHARMACY_CONFIG.brand.pharmacistName} ({PHARMACY_CONFIG.brand.pharmacistCode})</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black leading-[1.15] text-[#0A352C] text-balance">
              {PHARMACY_CONFIG.brand.tagline}
            </h1>

            <p className="text-sm md:text-base text-[#0A352C]/80 leading-relaxed max-w-xl">
              {PHARMACY_CONFIG.brand.description}
            </p>

            {/* Clean Clinical Search Input */}
            <div className="relative">
              <div className="flex items-center gap-2 bg-white rounded-lg p-1.5 border border-[#0A352C]/20 shadow-xs">
                <Search className="w-4 h-4 mr-2.5 text-[#0F6E5B] shrink-0" />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="جستجوی ضدآفتاب، مکمل، سرم یا داروی نسخه‌ای..."
                  className="flex-1 h-10 bg-transparent text-sm focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="جستجوی صوتی"
                  onClick={() => {
                    setVoiceActive((v) => !v);
                    if (!voiceActive) setSearchText("ضدآفتاب");
                  }}
                  className={`w-9 h-9 rounded-md flex items-center justify-center transition-colors shrink-0 ${
                    voiceActive ? "bg-amber-600 text-white" : "bg-[#E6F3EF] text-[#0A352C]"
                  }`}
                >
                  <Mic className="w-4 h-4" />
                </button>
              </div>

              {suggestions.length > 0 && searchText.trim() ? (
                <div className="absolute left-0 right-0 top-full mt-1.5 z-30 bg-white rounded-lg border border-[#0A352C]/15 shadow-lg p-1.5 space-y-1">
                  {suggestions.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSearchText(s.name);
                        scrollTo("#pharmacy-catalog", -70);
                      }}
                      className="w-full p-2.5 rounded-md hover:bg-[#E6F3EF]/60 text-right flex items-center justify-between text-xs font-bold"
                    >
                      <span>{s.name}</span>
                      <span className="text-[#0F6E5B] tabular-nums">{formatToman(s.price)}</span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollTo("#pharmacy-rx", -70)}
                className="px-6 py-3 rounded-lg bg-[#0F6E5B] text-white font-bold text-sm inline-flex items-center gap-2 hover:bg-[#0A352C] transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>ثبت کد رهگیری نسخه</span>
              </button>
              <button
                type="button"
                onClick={() => setChatOpen(true)}
                className="px-5 py-3 rounded-lg bg-white border border-[#0A352C]/25 text-[#0A352C] font-bold text-sm hover:bg-[#E6F3EF]/50 transition-colors"
              >
                پرسش از دکتر داروساز
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-[#0A352C]/15 bg-white shadow-sm">
              <div className="aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={PHARMACY_CONFIG.media.heroBotanical}
                  alt="بخش داروسازی و مشاوره تخصصی داروخانه آرکا"
                  className="w-full h-full"
                />
              </div>
              <div className="px-5 py-3.5 bg-white border-t border-[#0A352C]/10 flex items-center justify-between text-xs">
                <span className="font-bold text-[#0A352C]">تحویل بهداشتی اکسپرس زیر ۴۵ دقیقه در تهران</span>
                <span className="text-[#0F6E5B] font-bold">کنترل بارکد تی‌تک (TTAC)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORIES RAIL */}
      <section className="bg-[#E6F3EF]/60 border-y border-[#0A352C]/10 py-8">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10">
          <StoriesRail
            highlights={PHARMACY_CONFIG.stories}
            heading="توصیه‌های روز داروساز"
            subheading="زمان‌بندی مصرف مکمل‌ها، مراقبت فصلی و نکات نگهداری دارو"
            theme="light"
            onAction={() => scrollTo("#pharmacy-rx", -70)}
          />
        </div>
      </section>

      {/* PRESCRIPTION INTAKE */}
      <section id="pharmacy-rx" className="py-10 max-w-[1320px] mx-auto px-5 md:px-10 space-y-4">
        {rxNotice ? (
          <div className="p-4 rounded-lg bg-amber-50 border border-amber-300 text-amber-950 text-xs sm:text-sm font-bold flex items-center justify-between gap-3">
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

      {/* CLINICAL CATALOG WITH UNDERLINE FILTER BAR + REAL STUDIO PHOTOS */}
      <section id="pharmacy-catalog" className="py-10 max-w-[1320px] mx-auto px-5 md:px-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#0A352C]/15 pb-4">
          <div>
            <p className="text-xs font-bold text-[#0F6E5B]">اقلام تاییدشده وزارت بهداشت</p>
            <h2 className="text-2xl md:text-3xl font-black mt-1">منتخب داروخانه و مکمل‌های درمانی</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {PHARMACY_CONFIG.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.title)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold border transition-colors ${
                  activeCat === cat.title
                    ? "bg-[#0A352C] text-white border-[#0A352C]"
                    : "bg-white border-[#0A352C]/15 text-[#0A352C]/80 hover:border-[#0F6E5B]"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProducts.map((p) => {
            const locked = p.requiresRx && !rxAttached;
            const isBouncing = bounceId === p.id;
            return (
              <article
                key={p.id}
                className="rounded-xl bg-white border border-[#0A352C]/12 overflow-hidden flex flex-col justify-between clinical-card-hover"
              >
                <div>
                  <div className="aspect-[4/3] bg-[#F7FAF9] border-b border-[#0A352C]/10 relative overflow-hidden">
                    <SafeImage src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-white/95 border border-[#0A352C]/15 font-mono-tech text-[10px] font-bold text-[#0A352C]">
                      {p.ircCode}
                    </span>
                    {p.requiresRx ? (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-amber-100 border border-amber-300 text-amber-950 text-[11px] font-bold inline-flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        <span>نیاز به نسخه</span>
                      </span>
                    ) : null}
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between text-[11px] text-[#0F6E5B] font-bold mb-1.5">
                      <span>{p.brandLine}</span>
                      <span>{p.category}</span>
                    </div>
                    <h3 className="font-black text-base leading-snug text-[#0A352C]">{p.name}</h3>
                    <p className="text-[11px] text-[#0A352C]/60 mt-1">{p.dosage}</p>
                    <p className="text-xs text-[#0A352C]/75 mt-2.5 leading-relaxed">{p.summary}</p>
                  </div>
                </div>

                <div className="px-5 py-4 border-t border-[#0A352C]/10 bg-[#F7FAF9]/50 flex items-center justify-between gap-3">
                  <span className="font-black text-sm tabular-nums text-[#0F6E5B]">
                    {formatToman(p.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAddToCart(p)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                      isBouncing ? "scale-95" : "scale-100"
                    } ${
                      locked
                        ? "bg-amber-700 text-white hover:bg-amber-800"
                        : "bg-[#0F6E5B] text-white hover:bg-[#0A352C]"
                    }`}
                  >
                    {locked ? "ثبت نسخه برای خرید" : "افزودن به سبد"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CLINICAL MINI-APPS */}
      <section id="pharmacy-tools" className="py-10 max-w-[1320px] mx-auto px-5 md:px-10">
        <PharmacyMiniApps />
      </section>

      {/* DISPATCH TIMELINE */}
      <section className="py-12 bg-[#0A352C] text-white">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10">
          <div className="max-w-xl mb-8">
            <p className="text-xs font-bold text-[#A7F3D0] mb-1.5">استاندارد آماده‌سازی دارو</p>
            <h2 className="text-2xl md:text-4xl font-black">فرایند کنترل فنی تا تحویل درب منزل</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PHARMACY_CONFIG.routeJourney.map((st, idx) => (
              <Reveal key={st.step} delay={idx * 0.06}>
                <div className="h-full rounded-xl bg-white/5 border border-white/15 p-5 space-y-2.5">
                  <span className="inline-block font-mono-tech text-xs px-2.5 py-1 rounded-md bg-[#0F6E5B] text-[#A7F3D0] font-bold">
                    {st.step}
                  </span>
                  <h3 className="font-bold text-base">{st.title}</h3>
                  <p className="text-xs text-white/75 leading-relaxed">{st.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CLINICAL NOTES + GROUNDING + FAQ */}
      <section id="pharmacy-articles" className="py-12 max-w-[1320px] mx-auto px-5 md:px-10 space-y-12">
        <div>
          <h2 className="text-2xl md:text-3xl font-black mb-6">یادداشت‌های علمی داروساز</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {PHARMACY_CONFIG.articles.map((art) => (
              <article key={art.id} className="rounded-xl bg-white border border-[#0A352C]/12 p-6 space-y-2.5">
                <p className="text-xs text-[#0F6E5B] font-bold">
                  {art.category} · {art.readTime}
                </p>
                <h3 className="font-black text-base leading-snug">{art.title}</h3>
                <p className="text-xs text-[#0A352C]/75 leading-relaxed">{art.excerpt}</p>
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
          containerClass="rounded-xl bg-white border border-[#0A352C]/15 text-[#0A352C]"
          buttonClass="bg-[#0F6E5B] text-white"
          accentTextClass="text-[#0F6E5B]"
        />

        <div className="max-w-3xl">
          <h3 className="text-xl md:text-2xl font-black mb-5">سوالات متداول پذیرش و ارسال</h3>
          <Accordion items={PHARMACY_CONFIG.faqs} borderClass="border-[#0A352C]/15" itemBgClass="bg-white" />
        </div>
      </section>

      {/* CLINICAL LICENSE & DISCLAIMER FOOTER */}
      <footer className="bg-[#0A352C] text-white py-12 px-5 md:px-10 border-t border-white/10">
        <div className="max-w-[1320px] mx-auto space-y-8">
          <div className="grid md:grid-cols-12 gap-8 items-start text-xs">
            <div className="md:col-span-5 space-y-2">
              <p className="text-xl font-black">{PHARMACY_CONFIG.brand.name}</p>
              <p className="opacity-80 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#A7F3D0] shrink-0 mt-0.5" />
                <span>{PHARMACY_CONFIG.brand.address}</span>
              </p>
              <p className="opacity-70">{PHARMACY_CONFIG.brand.hours}</p>
            </div>

            <div className="md:col-span-4 p-4 rounded-lg bg-white/5 border border-white/15 space-y-1.5">
              <p className="font-bold text-[#A7F3D0]">مسئولیت فنی و مجوز رسمی</p>
              <p>{PHARMACY_CONFIG.brand.pharmacistName}</p>
              <p className="opacity-80">{PHARMACY_CONFIG.brand.pharmacistCode}</p>
              <p className="opacity-80">{PHARMACY_CONFIG.brand.licenseNo}</p>
            </div>

            <div className="md:col-span-3 space-y-2 font-bold">
              <p className="flex items-center gap-2 text-[#A7F3D0]">
                <PhoneCall className="w-4 h-4" />
                <span>{PHARMACY_CONFIG.brand.phone}</span>
              </p>
              <p className="font-normal opacity-80">اینستاگرام: {PHARMACY_CONFIG.brand.instagram}</p>
              <p className="font-normal opacity-80 inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#A7F3D0]" />
                <span>تحویل پلمب با زنجیره سرد</span>
              </p>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-white/5 border border-amber-300/35 text-xs text-amber-200 font-bold">
            سلب مسئولیت پزشکی: اطلاعات این وب‌سایت جایگزین مشاوره پزشک یا داروساز نیست و هیچ توصیه درمانی یا تجویز دوز دارو ارائه نمی‌کند.
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Action Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-[9900] bg-[#0A352C] text-white border-t border-white/15 px-3 py-2 grid grid-cols-4 gap-1.5 text-[11px] font-bold">
        <button type="button" onClick={() => scrollTo(0)} className="py-2 rounded-lg bg-white/10">
          جستجو
        </button>
        <button type="button" onClick={() => scrollTo("#pharmacy-rx", -70)} className="py-2 rounded-lg bg-amber-600">
          نسخه
        </button>
        <button type="button" onClick={() => setCartOpen(true)} className="py-2 rounded-lg bg-[#0F6E5B]">
          سبد ({toFa(totalCount)})
        </button>
        <button type="button" onClick={() => setChatOpen((v) => !v)} className="py-2 rounded-lg bg-[#E6F3EF] text-[#0A352C]">
          داروساز
        </button>
      </div>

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
