import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { MapPin, ShoppingBag } from "lucide-react";
import "./theme.css";
import { CAFE_CONFIG } from "./config";
import { BrewCalculatorLab, CafeCartDrawer } from "./components/CafeInteractive";
import { StoriesRail } from "../../shared/components/Stories";
import { BackToArkaPill, RouteMeta, SafeImage, useRouteTransition } from "../../shared/components/UiPrimitives";
import { DemoContactPanel, DemoPageKey, normalizeDemoPage } from "../../shared/components/DemoSubpages";
import { SearchGroundingWidget } from "../../shared/components/SearchGroundingWidget";
import { formatToman, toFa } from "../../shared/utils/persian";
import { useLenisScroll } from "../../shared/motion/LenisProvider";

function TastingDots({ count }: { count: number }) {
  return (
    <span className="inline-flex items-center gap-1" aria-label={`${toFa(count)} از ۵`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`w-2 h-2 rounded-full ${
            i <= count ? "bg-[#243A2E]" : "bg-[#3E271E]/15"
          }`}
        />
      ))}
    </span>
  );
}

export default function CafeSite() {
  const { page } = useParams<{ page?: string }>();
  const activePage: DemoPageKey = normalizeDemoPage(page);
  const go = useRouteTransition();
  const { scrollTo } = useLenisScroll();
  const [roastFilter, setRoastFilter] = useState("همه");
  const [selectedWeight, setSelectedWeight] = useState<250 | 500 | 1000>(250);
  const [selectedGrind, setSelectedGrind] = useState("دانه کامل");
  const [cartOpen, setCartOpen] = useState(false);
  const [subscription, setSubscription] = useState(false);
  const [cart, setCart] = useState<{ id: string; name: string; price: number }[]>([]);

  const weightMultiplier = selectedWeight === 250 ? 1 : selectedWeight === 500 ? 1.9 : 3.6;

  const filteredBeans = useMemo(() => {
    if (roastFilter === "همه") return CAFE_CONFIG.beans;
    return CAFE_CONFIG.beans.filter((b) => b.roastLevel === roastFilter);
  }, [roastFilter]);

  const addBean = (origin: string, base250: number) => {
    const finalPrice = Math.round(base250 * weightMultiplier);
    setCart((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random()}`,
        name: `${origin} (${toFa(selectedWeight)} گرم · ${selectedGrind})`,
        price: finalPrice,
      },
    ]);
    setCartOpen(true);
  };

  const navigatePage = (next: DemoPageKey, anchor?: string) => {
    const target = next === "home" ? "/cafe" : `/cafe/${next}`;
    go(target);
    window.setTimeout(() => {
      if (anchor) scrollTo(anchor, -70);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    }, 60);
  };

  const navLinks: { key: DemoPageKey; label: string }[] = [
    { key: "home", label: "خانه" },
    { key: "shop", label: "فروشگاه دانه" },
    { key: "about", label: "درباره رُستری" },
    { key: "contact", label: "تماس با ما" },
  ];

  const metaByPage: Record<DemoPageKey, { title: string; desc: string }> = {
    home: {
      title: `${CAFE_CONFIG.brand.name} | ${CAFE_CONFIG.brand.tagline}`,
      desc: CAFE_CONFIG.brand.description,
    },
    shop: {
      title: `فروشگاه دانه‌های تک‌خاستگاه و منوی بار | ${CAFE_CONFIG.brand.name}`,
      desc: "خرید آنلاین دانه قهوه تازه‌رُست اتیوپی و کلمبیا با انتخاب آسیاب دلخواه.",
    },
    about: {
      title: `درباره رُستری تخصصی آرکا و آزمایشگاه دم‌آوری | ${CAFE_CONFIG.brand.name}`,
      desc: "آشنایی با استانداردهای رُست صبحگاهی، امتیاز +۸۸ SCA و فرمول دم‌آوری V60.",
    },
    contact: {
      title: `تماس و نشانی عمارت کافه | ${CAFE_CONFIG.brand.name}`,
      desc: `نشانی حضوری و سفارش اشتراک ماهانه قهوه: ${CAFE_CONFIG.brand.address}`,
    },
  };

  return (
    <div className="cafe-theme min-h-screen relative overflow-x-hidden pb-14 sm:pb-0">
      <RouteMeta
        title={metaByPage[activePage].title}
        description={metaByPage[activePage].desc}
        schemaType="CafeOrCoffeeShop"
        schemaData={{
          telephone: CAFE_CONFIG.brand.phone,
          address: CAFE_CONFIG.brand.address,
        }}
      />
      <BackToArkaPill className="bg-[#243A2E] text-[#FAF7F2] border-white/25" />

      {/* CENTERED WORDMARK EDITORIAL ROASTERY HEADER */}
      <header className="sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-sm border-b-2 border-[#3E271E]">
        <div className="max-w-[1380px] mx-auto px-5 md:px-10 h-16 grid grid-cols-3 items-center">
          <nav className="hidden md:flex items-center gap-5 text-xs font-bold text-[#3E271E]">
            {navLinks.slice(0, 2).map((n) => (
              <button
                key={n.key}
                type="button"
                onClick={() => navigatePage(n.key)}
                className={activePage === n.key ? "text-[#243A2E] underline underline-offset-4 whitespace-nowrap" : "hover:text-[#243A2E] whitespace-nowrap"}
              >
                {n.label}
              </button>
            ))}
          </nav>
          <div className="md:hidden" />

          <button type="button" onClick={() => navigatePage("home")} className="font-classic-display text-2xl md:text-3xl font-bold text-[#3E271E] text-center whitespace-nowrap">
            {CAFE_CONFIG.brand.name}
          </button>

          <div className="flex items-center justify-end gap-5 text-xs font-bold">
            {navLinks.slice(2).map((n) => (
              <button
                key={n.key}
                type="button"
                onClick={() => navigatePage(n.key)}
                className={activePage === n.key ? "hidden md:inline text-[#243A2E] underline underline-offset-4 whitespace-nowrap" : "hidden md:inline hover:text-[#243A2E] whitespace-nowrap"}
              >
                {n.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-1.5 text-[#243A2E] hover:underline whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>کیسه خرید ({toFa(cart.length)})</span>
            </button>
          </div>
        </div>
      </header>

      {activePage === "home" ? (
      <>
      {/* FULL-BLEED BROADSHEET SPLIT HERO (Clean, Edge-to-Edge, Unboxed) */}
      <section className="border-b border-[#3E271E]/25">
        <div className="max-w-[1380px] mx-auto grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 px-5 md:px-10 py-12 lg:py-20 flex flex-col justify-between gap-8 border-b lg:border-b-0 lg:border-l border-[#3E271E]/20">
            <div className="space-y-5">
              <p className="text-xs font-bold text-[#243A2E]">
                رُست صبح امروز · عمارت بهار تهران
              </p>
              <h1 className="font-classic-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] text-[#3E271E] text-balance">
                {CAFE_CONFIG.brand.tagline}
              </h1>
              <p className="text-sm text-[#3E271E]/80 leading-relaxed max-w-md">
                {CAFE_CONFIG.brand.description}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => scrollTo("#cafe-beans", -70)}
                  className="px-7 py-3 bg-[#243A2E] text-[#FAF7F2] text-xs font-bold hover:opacity-90"
                >
                  سفارش دانه تازه‌رُست
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("#cafe-brew", -70)}
                  className="px-6 py-3 border border-[#3E271E] text-[#3E271E] text-xs font-bold hover:bg-[#EDE6D9]"
                >
                  فرمول دم‌آوری V60
                </button>
              </div>
            </div>

            {/* Printed Dispatch Specifications */}
            <div className="grid grid-cols-3 border-t border-[#3E271E]/20 pt-5 text-xs gap-4">
              <div>
                <span className="opacity-65 block">فاصله ارسال</span>
                <strong className="text-sm font-black">زیر ۴۸ ساعت پس از رُست</strong>
              </div>
              <div>
                <span className="opacity-65 block">کیفیت دانه</span>
                <strong className="text-sm font-black">امتیاز +۸۸ SCA</strong>
              </div>
              <div>
                <span className="opacity-65 block">آسیاب سفارشی</span>
                <strong className="text-sm font-black">در لحظه بسته‌بندی</strong>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 min-h-[300px] lg:min-h-[500px] bg-[#EDE6D9]">
            <SafeImage
              src={CAFE_CONFIG.media.heroRoastery}
              alt="دم‌آوری دستی V60 در کافه و رُستری آرکا"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* STORIES */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 py-10 border-b border-[#3E271E]/15">
        <StoriesRail
          highlights={CAFE_CONFIG.stories}
          heading="گزارش روزانه رُستری"
          subheading="گزارش برشته‌کاری بچ‌ها و تست کاپینگ هفتگی"
          theme="light"
          onAction={() => scrollTo("#cafe-beans", -70)}
        />
      </section>

      {/* SINGLE-ORIGIN PACKAGING CARDS (With Real Bag Photography + Printed Dot Scales) */}
      <section id="cafe-beans" className="max-w-[1380px] mx-auto px-5 md:px-10 py-14 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#3E271E]/20 pb-4">
          <div>
            <p className="text-xs font-bold text-[#243A2E]">فروشگاه دانه قهوه تک‌خاستگاه</p>
            <h2 className="font-classic-display text-3xl md:text-5xl font-bold text-[#3E271E] mt-1">
              فصل برداشت و رُست این هفته
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {["همه", "لایت", "مدیوم", "اسپرسو کلاسیک"].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRoastFilter(r)}
                className={`px-3.5 py-1.5 text-xs font-bold border ${
                  roastFilter === r
                    ? "bg-[#3E271E] text-[#FAF7F2] border-[#3E271E]"
                    : "bg-white border-[#3E271E]/25 text-[#3E271E]"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Weight & Grind Controls Bar */}
        <div className="bg-[#EDE6D9] border border-[#3E271E]/20 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold">وزن بسته:</span>
            {([250, 500, 1000] as const).map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setSelectedWeight(w)}
                className={`px-3 py-1.5 border font-bold ${
                  selectedWeight === w
                    ? "bg-[#243A2E] text-[#FAF7F2] border-[#243A2E]"
                    : "bg-[#FAF7F2] border-[#3E271E]/20"
                }`}
              >
                {toFa(w)} گرم
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold">آسیاب:</span>
            {["دانه کامل", "اسپرسو", "V60 فیلتر", "فرنچ‌پرس"].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setSelectedGrind(g)}
                className={`px-3 py-1.5 border font-bold ${
                  selectedGrind === g
                    ? "bg-[#3E271E] text-[#FAF7F2] border-[#3E271E]"
                    : "bg-[#FAF7F2] border-[#3E271E]/20"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredBeans.map((bean) => {
            const finalPrice = Math.round(bean.price250 * weightMultiplier);
            return (
              <article
                key={bean.id}
                className="bg-white border border-[#3E271E]/20 grid sm:grid-cols-12 overflow-hidden"
              >
                <div className="sm:col-span-5 bg-[#EDE6D9] min-h-[200px]">
                  <SafeImage
                    src={bean.image}
                    alt={bean.origin}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] text-[#243A2E] font-bold">
                      <span>رُست {bean.roastLevel} · {bean.process}</span>
                      <span>SCA {bean.scaScore}</span>
                    </div>
                    <h3 className="font-bold text-lg text-[#3E271E]">{bean.origin}</h3>
                    <p className="text-xs font-medium text-[#3E271E]/80">{bean.notes}</p>
                    <p className="text-xs text-[#3E271E]/65 leading-relaxed">{bean.description}</p>

                    <div className="pt-2 border-t border-[#3E271E]/10 space-y-1.5 text-[11px]">
                      <div className="flex items-center justify-between">
                        <span>اسیدیته</span>
                        <TastingDots count={bean.acidityDots} />
                      </div>
                      <div className="flex items-center justify-between">
                        <span>شیرینی</span>
                        <TastingDots count={bean.sweetnessDots} />
                      </div>
                      <div className="flex items-center justify-between">
                        <span>بادی (غلظت)</span>
                        <TastingDots count={bean.bodyDots} />
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#3E271E]/15 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[11px] opacity-65 block">{toFa(selectedWeight)} گرم · {selectedGrind}</span>
                      <strong className="text-base font-black text-[#243A2E] tabular-nums">
                        {formatToman(finalPrice)}
                      </strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => addBean(bean.origin, bean.price250)}
                      className="px-4 py-2.5 bg-[#243A2E] text-[#FAF7F2] text-xs font-bold hover:opacity-90"
                    >
                      افزودن به کیسه
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* PRINTED BREW FORMULA */}
      <section id="cafe-brew" className="max-w-[1380px] mx-auto px-5 md:px-10 py-6">
        <BrewCalculatorLab />
      </section>

      {/* CLASSIC PRINTED BROADSHEET CAFE MENU WITH DOTTED LEADERS */}
      <section id="cafe-menu" className="max-w-[1380px] mx-auto px-5 md:px-10 py-14 space-y-8">
        <div className="text-center max-w-lg mx-auto border-b border-[#3E271E]/25 pb-5">
          <p className="text-xs font-bold text-[#243A2E]">منوی سرو حضوری کافه</p>
          <h2 className="font-classic-display text-3xl md:text-5xl font-bold text-[#3E271E] mt-1">
            بارِ اسپرسو، دم‌آوری و بیکری
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {CAFE_CONFIG.menuSections.map((sec) => (
            <div key={sec.category} className="space-y-4">
              <h3 className="font-bold text-base text-[#243A2E] border-b-2 border-[#243A2E] pb-2">
                {sec.category}
              </h3>
              <div className="space-y-5">
                {sec.items.map((item) => (
                  <div key={item.name}>
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-sm text-[#3E271E] shrink-0">{item.name}</span>
                      <span className="flex-1 border-b border-dotted border-[#3E271E]/35" />
                      <span className="font-bold text-sm text-[#243A2E] tabular-nums shrink-0">
                        {formatToman(item.price)}
                      </span>
                    </div>
                    <p className="text-xs text-[#3E271E]/65 mt-1">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LIVE COFFEE SEARCH */}
      <section className="max-w-[1380px] mx-auto px-5 md:px-10 pb-14">
        <SearchGroundingWidget
          domain="cafe"
          title="دانشنامه زنده قهوه تخصصی و خاستگاه‌ها"
          subtitle="جستجوی به‌روز درباره روش‌های دم‌آوری، انواع دانه عربیکا و استانداردهای رُست"
          suggestions={[
            "تفاوت قهوه تک‌خاستگاه اتیوپی شسته و طبیعی چیست؟",
            "بهترین دمای آب و درجه آسیاب برای دم‌آوری V60",
            "نسبت استاندارد اسپرسو دبل و زمان عصاره‌گیری",
          ]}
          containerClass="bg-white text-[#3E271E] border border-[#3E271E]/25 !rounded-none"
          buttonClass="bg-[#243A2E] text-[#FAF7F2] !rounded-none"
          accentTextClass="text-[#243A2E]"
        />
      </section>

      {/* BOTANICAL FOREST FOOTER */}
      </>
      ) : null}

      {activePage === "shop" ? (
        <main className="max-w-[1380px] mx-auto px-5 md:px-10 py-12 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#3E271E]/25 pb-5">
            <div>
              <p className="text-xs font-bold text-[#243A2E]">فروشگاه دانه تازه‌رُست</p>
              <h1 className="font-classic-display text-3xl md:text-5xl font-bold text-[#3E271E] mt-1">
                دانه‌های تک‌خاستگاه و منوی بار کافه
              </h1>
            </div>
            <div className="flex flex-wrap gap-2">
              {["همه", "لایت", "مدیوم", "اسپرسو کلاسیک"].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRoastFilter(r)}
                  className={`px-3.5 py-1.5 text-xs font-bold border ${
                    roastFilter === r
                      ? "bg-[#3E271E] text-[#FAF7F2] border-[#3E271E]"
                      : "bg-white border-[#3E271E]/25 text-[#3E271E]"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {filteredBeans.map((bean) => {
              const finalPrice = Math.round(bean.price250 * weightMultiplier);
              return (
                <article key={bean.id} className="bg-white border border-[#3E271E]/20 grid sm:grid-cols-12 overflow-hidden">
                  <div className="sm:col-span-5 bg-[#EDE6D9] min-h-[200px]">
                    <SafeImage src={bean.image} alt={bean.origin} className="w-full h-full object-cover" />
                  </div>
                  <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-bold text-[#243A2E]">رُست {bean.roastLevel} · SCA {bean.scaScore}</p>
                      <h2 className="font-bold text-lg text-[#3E271E] mt-1">{bean.origin}</h2>
                      <p className="text-xs text-[#3E271E]/75 mt-2">{bean.notes}</p>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-[#3E271E]/15">
                      <strong className="font-black text-[#243A2E] tabular-nums">{formatToman(finalPrice)}</strong>
                      <button
                        type="button"
                        onClick={() => addBean(bean.origin, bean.price250)}
                        className="px-4 py-2 bg-[#243A2E] text-[#FAF7F2] text-xs font-bold"
                      >
                        افزودن به کیسه
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </main>
      ) : null}

      {activePage === "about" ? (
        <main className="max-w-[1380px] mx-auto px-5 md:px-10 py-12 space-y-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center border border-[#3E271E]/20 bg-white p-6 md:p-10">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-bold text-[#243A2E]">درباره کافه و رُستری تخصصی آرکا</p>
              <h1 className="font-classic-display text-3xl md:text-5xl font-bold text-[#3E271E]">
                رُست صبحگاهی، احترام به خاستگاه دانه
              </h1>
              <p className="text-sm text-[#3E271E]/80 leading-relaxed">{CAFE_CONFIG.brand.description}</p>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] bg-[#EDE6D9] overflow-hidden">
                <SafeImage src={CAFE_CONFIG.media.heroRoastery} alt="دم‌آوری قهوه تخصصی در رُستری آرکا" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
          <BrewCalculatorLab />
        </main>
      ) : null}

      {activePage === "contact" ? (
        <main className="max-w-[1380px] mx-auto px-5 md:px-10 py-12 space-y-8">
          <div>
            <p className="text-xs font-bold text-[#243A2E]">عمارت بهار و سفارش سازمانی</p>
            <h1 className="font-classic-display text-3xl md:text-5xl font-bold text-[#3E271E] mt-1">تماس با کافه و رُستری آرکا</h1>
          </div>

          <DemoContactPanel
            brandName={CAFE_CONFIG.brand.name}
            phone={CAFE_CONFIG.brand.phone}
            address={CAFE_CONFIG.brand.address}
            hours={CAFE_CONFIG.brand.hours}
            instagram={CAFE_CONFIG.brand.instagram}
            topics={["سفارش عمده کافه و شرکت‌ها", "اشتراک ماهانه دانه تازه‌رُست", "رزرو میز گروهی عمارت", "سوال درباره آسیاب و دم‌آوری"]}
            theme={{
              surfaceClass: "bg-white border border-[#3E271E]/20",
              inputClass: "bg-[#FAF7F2] border border-[#3E271E]/25 focus:border-[#243A2E] text-[#3E271E]",
              buttonClass: "bg-[#243A2E] text-[#FAF7F2] hover:opacity-90",
              accentTextClass: "text-[#243A2E]",
              mutedTextClass: "text-[#3E271E]/75",
            }}
          />
        </main>
      ) : null}

      <footer className="bg-[#243A2E] text-[#FAF7F2] py-14 px-5 md:px-10 border-t-4 border-[#3E271E]">
        <div className="max-w-[1380px] mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div className="space-y-3">
            <p className="font-classic-display text-4xl font-bold">{CAFE_CONFIG.brand.name}</p>
            <p className="text-xs text-[#FAF7F2]/80 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#EDE6D9]" />
              <span>{CAFE_CONFIG.brand.address}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs font-bold">
            {navLinks.map((n) => (
              <button key={n.key} type="button" onClick={() => navigatePage(n.key)} className="hover:underline">
                {n.label}
              </button>
            ))}
          </div>
          <div className="text-xs space-y-1 text-right md:text-left">
            <p className="font-bold">{CAFE_CONFIG.brand.hours}</p>
            <p className="opacity-80">{CAFE_CONFIG.brand.phone} · {CAFE_CONFIG.brand.instagram}</p>
          </div>
        </div>
      </footer>

      <CafeCartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        subscription={subscription}
        onToggleSub={() => setSubscription((v) => !v)}
        onClear={() => setCart([])}
      />
    </div>
  );
}
