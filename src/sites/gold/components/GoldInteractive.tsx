import React, { useMemo, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Award, CheckCircle2, MessageCircle, RotateCw, Scale, ShieldCheck, ZoomIn } from "lucide-react";
import { GOLD_CONFIG } from "../config";
import { formatNumberFa, formatToman, toFa } from "../../../shared/utils/persian";
import { Drawer, SafeImage } from "../../../shared/components/UiPrimitives";
import { TazhibCorner } from "./PersianOrnaments";

export function GoldPriceCalculator({ liveBase18 }: { liveBase18: number }) {
  const [weight, setWeight] = useState(8.5);
  const [karat, setKarat] = useState<18 | 21 | 24>(18);
  const [ajrat, setAjrat] = useState(14);
  const [profit, setProfit] = useState(7);
  const [taxRate, setTaxRate] = useState(10);

  const calc = useMemo(() => {
    const karatMultiplier = karat === 18 ? 1 : karat === 21 ? 21 / 18 : 24 / 18;
    const gramPrice = liveBase18 * karatMultiplier;
    const rawGold = weight * gramPrice;
    const ajratAmount = rawGold * (ajrat / 100);
    const profitAmount = (rawGold + ajratAmount) * (profit / 100);
    const taxAmount = (ajratAmount + profitAmount) * (taxRate / 100);
    const total = rawGold + ajratAmount + profitAmount + taxAmount;

    return {
      gramPrice,
      rawGold,
      ajratAmount,
      profitAmount,
      taxAmount,
      total,
      chartData: [
        { name: "بهای طلای خام", value: Math.round(rawGold), color: "#C9A24B" },
        { name: "اجرت ساخت", value: Math.round(ajratAmount), color: "#2BA8A0" },
        { name: "سود فروش", value: Math.round(profitAmount), color: "#8C5B32" },
        { name: "مالیات بر ارزش افزوده", value: Math.round(taxAmount), color: "#9E2A2B" },
      ],
    };
  }, [ajrat, karat, liveBase18, profit, taxRate, weight]);

  return (
    <div className="relative bg-[#F5EFE2] text-[#081C26] p-6 md:p-10 border-2 border-[#C9A24B] gold-double-frame overflow-hidden">
      <TazhibCorner className="w-12 h-12 absolute top-2 right-2 opacity-60" color="#081C26" />
      <TazhibCorner className="w-12 h-12 absolute top-2 left-2 -scale-x-100 opacity-60" color="#081C26" />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#081C26]/20 pb-6 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#3D0C16] mb-1.5">
            <Scale className="w-4 h-4" />
            <span>برگه رسمی محاسبه جزءبه‌جزء فاکتور اتحادیه</span>
          </div>
          <h3 className="font-gold-display text-3xl md:text-4xl font-bold">
            ترازوی شفاف قیمت طلا و جواهر
          </h3>
        </div>
        <p className="text-xs text-[#081C26]/75 max-w-md leading-relaxed">
          مالیات ارزش افزوده مطابق قانون تنها بر مجموع اجرت ساخت و سود فروش لحاظ می‌شود، نه روی اصل طلا.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Controls */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <div className="flex justify-between text-xs font-bold mb-2">
              <span>وزن خالص قطعه (گرم)</span>
              <span className="tabular-nums text-sm border-b border-[#3D0C16] pb-0.5">
                {formatNumberFa(weight, 1)} گرم
              </span>
            </div>
            <input
              type="range"
              min={0.5}
              max={60}
              step={0.5}
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full accent-[#3D0C16]"
            />
          </div>

          <div>
            <p className="text-xs font-bold mb-2">انتخاب عیار استاندارد</p>
            <div className="grid grid-cols-3 border border-[#081C26]/25 divide-x divide-x-reverse divide-[#081C26]/20 bg-white/60">
              {([18, 21, 24] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setKarat(k)}
                  className={`py-2.5 text-xs font-bold transition-colors ${
                    karat === k
                      ? "bg-[#081C26] text-[#F5EFE2]"
                      : "text-[#081C26] hover:bg-[#081C26]/5"
                  }`}
                >
                  عیار {toFa(k)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold mb-1">اجرت ساخت (٪)</label>
              <input
                type="number"
                min={0}
                max={35}
                value={ajrat}
                onChange={(e) => setAjrat(Math.max(0, Math.min(40, Number(e.target.value))))}
                className="w-full h-11 px-3 bg-white border border-[#081C26]/25 text-sm font-bold tabular-nums focus:outline-none focus:border-[#081C26]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">سود فروش (٪)</label>
              <input
                type="number"
                min={0}
                max={15}
                value={profit}
                onChange={(e) => setProfit(Math.max(0, Math.min(20, Number(e.target.value))))}
                className="w-full h-11 px-3 bg-white border border-[#081C26]/25 text-sm font-bold tabular-nums focus:outline-none focus:border-[#081C26]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">مالیات قانونی (٪)</label>
              <input
                type="number"
                min={0}
                max={15}
                value={taxRate}
                onChange={(e) => setTaxRate(Math.max(0, Math.min(25, Number(e.target.value))))}
                className="w-full h-11 px-3 bg-white border border-[#081C26]/25 text-sm font-bold tabular-nums focus:outline-none focus:border-[#081C26]"
              />
            </div>
          </div>

          <p className="text-[11px] text-[#081C26]/70 leading-relaxed border-t border-[#081C26]/15 pt-3">
            نرخ هر گرم پایه نمایش‌داده‌شده در تابلو برای برآورد فاکتور است و قیمت نهایی لحظه معامله بر اساس تابلوی رسمی اتحادیه ثبت می‌شود.
          </p>
        </div>

        {/* Itemized Invoice Ledger + Donut Chart */}
        <div className="lg:col-span-6 bg-[#081C26] text-[#F5EFE2] border border-[#C9A24B] p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#C9A24B]/25 pb-3 text-xs">
            <span className="text-[#E7CF8E] font-bold">ریز اقلام فاکتور زرگری</span>
            <span className="font-mono-tech text-[11px] opacity-70">XRF VERIFIED · {toFa(karat)}K</span>
          </div>

          <div className="grid sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={calc.chartData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={38}
                    outerRadius={62}
                    paddingAngle={2}
                  >
                    {calc.chartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: unknown) => formatToman(Number(val) || 0)}
                    contentStyle={{
                      backgroundColor: "#06141B",
                      border: "1px solid #C9A24B",
                      borderRadius: "2px",
                      fontSize: "12px",
                      color: "#F5EFE2",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="sm:col-span-7 overflow-x-auto">
              <table className="w-full text-xs">
                <tbody className="divide-y divide-[#C9A24B]/15">
                  {calc.chartData.map((item) => (
                    <tr key={item.name}>
                      <td className="py-2 flex items-center gap-2">
                        <span className="w-2 h-2 shrink-0" style={{ backgroundColor: item.color }} />
                        <span className="opacity-85">{item.name}</span>
                      </td>
                      <td className="py-2 text-left font-bold tabular-nums">{formatToman(item.value)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pt-4 border-t border-[#C9A24B]/40 flex flex-wrap items-baseline justify-between gap-3">
            <span className="text-xs text-[#E7CF8E] font-bold">جمع کل قابل پرداخت</span>
            <span className="text-2xl md:text-3xl font-black text-white tabular-nums">
              {formatToman(calc.total)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GoldSavingsPlanner({ liveBase18 }: { liveBase18: number }) {
  const [monthlyMillion, setMonthlyMillion] = useState(12);
  const [months, setMonths] = useState(10);

  const monthlyAmount = monthlyMillion * 1000000;
  const totalSaved = monthlyAmount * months;
  const totalGrams = totalSaved / liveBase18;

  return (
    <div className="bg-[#3D0C16] text-[#F5EFE2] p-6 md:p-10 border border-[#C9A24B]/60">
      <div className="grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs text-[#E7CF8E] font-bold">دفترچه پس‌انداز تدریجی طلای ۲۴ عیار</p>
          <h3 className="font-gold-display text-3xl md:text-4xl font-bold">
            اندوخته زرین خود را ماه‌به‌ماه بسازید
          </h3>

          <div>
            <div className="flex justify-between text-xs mb-2">
              <span>واریز ماهانه پیشنهادی</span>
              <span className="font-bold tabular-nums text-[#E7CF8E]">
                {formatToman(monthlyAmount)}
              </span>
            </div>
            <input
              type="range"
              min={2}
              max={60}
              step={2}
              value={monthlyMillion}
              onChange={(e) => setMonthlyMillion(Number(e.target.value))}
              className="w-full accent-[#C9A24B]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-2">
              <span>مدت برنامه پس‌انداز</span>
              <span className="font-bold tabular-nums text-[#E7CF8E]">{toFa(months)} ماه</span>
            </div>
            <input
              type="range"
              min={3}
              max={24}
              step={1}
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="w-full accent-[#C9A24B]"
            />
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#081C26] border border-[#C9A24B]/50 p-6 space-y-4">
          <table className="w-full text-xs">
            <tbody className="divide-y divide-[#C9A24B]/20">
              <tr>
                <td className="py-3 opacity-75">مجموع سرمایه واریزی</td>
                <td className="py-3 text-left text-base font-bold tabular-nums">{formatToman(totalSaved)}</td>
              </tr>
              <tr>
                <td className="py-3 opacity-75">معادل وزنی بر پایه نرخ امروز</td>
                <td className="py-3 text-left text-2xl font-black text-[#E7CF8E] tabular-nums">
                  {formatNumberFa(totalGrams, 2)} گرم
                </td>
              </tr>
            </tbody>
          </table>

          <p className="text-[11px] opacity-80 leading-relaxed pt-1">
            در پایان دوره، تمام وزن طلای تجمیع‌شده به صورت شمش استاندارد ۲۴ عیار یا قطعه طلای ۱۸ عیار بدون دریافت سود اضافه تحویل داده می‌شود.
          </p>
        </div>
      </div>
    </div>
  );
}

export type GoldProduct = (typeof GOLD_CONFIG.products)[number];

export function GoldProductDrawer({
  product,
  onClose,
  liveBase18,
}: {
  product: GoldProduct | null;
  onClose: () => void;
  liveBase18: number;
}) {
  const [angleIdx, setAngleIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [engraving, setEngraving] = useState("آرکا");
  const [giftBox, setGiftBox] = useState("جعبه مخمل لاجوردی");
  const [reserved, setReserved] = useState(false);

  if (!product) return null;

  const karatRatio = product.karat === 18 ? 1 : product.karat === 21 ? 21 / 18 : 24 / 18;
  const rawPrice = product.weight * liveBase18 * karatRatio;
  const ajratPrice = rawPrice * (product.ajratPercent / 100);
  const profitPrice = (rawPrice + ajratPrice) * (product.profitPercent / 100);
  const taxPrice = (ajratPrice + profitPrice) * 0.1;
  const finalPrice = rawPrice + ajratPrice + profitPrice + taxPrice;

  const angles = ["نمای روبه‌رو (۰°)", "زاویه ۹۰° جانبی", "زاویه ۱۸۰° پشت رکاب", "نمای ماکرو نگین (۲۷۰°)"];

  return (
    <Drawer
      open={Boolean(product)}
      onClose={() => {
        setReserved(false);
        onClose();
      }}
      title={product.name}
      className="bg-[#081C26] text-[#F5EFE2]"
    >
      <div className="space-y-6">
        <div className="relative overflow-hidden border border-[#C9A24B]/50 bg-[#051118]">
          <div
            className="aspect-[4/3] overflow-hidden transition-transform duration-300"
            style={{
              transform: `scale(${zoomed ? 1.35 : 1}) rotate(${angleIdx * 6}deg)`,
            }}
          >
            <SafeImage
              src={product.image}
              alt={product.name}
              className="w-full h-full"
            />
          </div>

          {product.engravable && engraving ? (
            <div className="absolute bottom-14 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/75 border border-[#C9A24B]/60 text-[#E7CF8E] font-gold-display text-sm">
              حکاکی: {engraving}
            </div>
          ) : null}

          <div className="p-3 bg-[#051118] border-t border-[#C9A24B]/20 flex items-center justify-between gap-2 text-xs">
            <button
              type="button"
              onClick={() => setAngleIdx((a) => (a + 1) % angles.length)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#C9A24B]/30 hover:border-[#C9A24B]"
            >
              <RotateCw className="w-3.5 h-3.5 text-[#C9A24B]" />
              <span>{angles[angleIdx]}</span>
            </button>
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 hover:border-white/50"
            >
              <ZoomIn className="w-3.5 h-3.5 text-[#2BA8A0]" />
              <span>{zoomed ? "بزرگ‌نمایی عادی" : "بزرگ‌نمایی ماکرو"}</span>
            </button>
          </div>
        </div>

        {/* Specimen Specs Table */}
        <dl className="grid grid-cols-2 border border-[#C9A24B]/30 divide-y divide-[#C9A24B]/20 text-xs">
          <div className="p-3 border-l border-[#C9A24B]/20">
            <dt className="opacity-65">وزن و عیار</dt>
            <dd className="font-bold text-sm tabular-nums mt-0.5">
              {formatNumberFa(product.weight, 1)} گرم · عیار {toFa(product.karat)}
            </dd>
          </div>
          <div className="p-3">
            <dt className="opacity-65">کد شناسنامه</dt>
            <dd className="font-mono-tech font-bold text-sm mt-0.5">{product.code}</dd>
          </div>
          <div className="p-3 col-span-2">
            <dt className="opacity-65">سنگ و استادکار</dt>
            <dd className="font-bold text-sm mt-0.5">
              {product.stone} · {product.craftsman}
            </dd>
          </div>
        </dl>

        {/* Price Breakdown */}
        <div className="p-4 bg-[#F5EFE2] text-[#081C26] border border-[#C9A24B] space-y-2 text-xs">
          <div className="flex justify-between">
            <span>بهای طلای خام</span>
            <span className="font-bold tabular-nums">{formatToman(rawPrice)}</span>
          </div>
          <div className="flex justify-between">
            <span>اجرت ({toFa(product.ajratPercent)}٪) + سود ({toFa(product.profitPercent)}٪)</span>
            <span className="font-bold tabular-nums">{formatToman(ajratPrice + profitPrice)}</span>
          </div>
          <div className="flex justify-between">
            <span>مالیات قانونی بر اجرت و سود</span>
            <span className="font-bold tabular-nums">{formatToman(taxPrice)}</span>
          </div>
          <div className="pt-2 border-t border-[#081C26]/20 flex justify-between text-sm font-black">
            <span>قیمت نهایی قطعه</span>
            <span className="tabular-nums text-[#3D0C16]">{formatToman(finalPrice)}</span>
          </div>
        </div>

        {product.engravable ? (
          <div>
            <label className="block text-xs font-bold mb-1.5 text-[#E7CF8E]">
              حکاکی سفارشی داخل رکاب (رایگان)
            </label>
            <input
              type="text"
              maxLength={18}
              value={engraving}
              onChange={(e) => setEngraving(e.target.value)}
              placeholder="نام یا تاریخ دلخواه..."
              className="w-full h-11 px-3.5 bg-white/5 border border-[#C9A24B]/40 text-sm focus:outline-none focus:border-[#C9A24B]"
            />
          </div>
        ) : null}

        <div>
          <label className="block text-xs font-bold mb-1.5 text-[#E7CF8E]">بسته‌بندی اختصاصی</label>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {["جعبه مخمل لاجوردی", "جعبه چوبی خاتم"].map((box) => (
              <button
                key={box}
                type="button"
                onClick={() => setGiftBox(box)}
                className={`py-2.5 px-3 border font-bold ${
                  giftBox === box
                    ? "bg-[#C9A24B] text-[#081C26] border-[#C9A24B]"
                    : "border-white/25 hover:border-white/50"
                }`}
              >
                {box}
              </button>
            ))}
          </div>
        </div>

        <div className="p-3.5 border border-[#2BA8A0]/40 bg-[#2BA8A0]/10 flex items-center gap-3 text-xs">
          <Award className="w-5 h-5 text-[#2BA8A0] shrink-0" />
          <span>همراه با شناسنامه اصالت زرگری آرکا و ضمانت بازخرید رسمی با نرخ تابلو.</span>
        </div>

        {reserved ? (
          <div className="p-4 bg-emerald-950/60 border border-emerald-400/50 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-300 mx-auto" />
            <p className="font-bold text-sm">قطعه به نام شما رزرو موقت شد</p>
            <a
              href={`https://wa.me/${GOLD_CONFIG.brand.whatsappPhone}?text=${encodeURIComponent(
                `سلام گالری طلای آرکا، برای رزرو قطعه ${product.name} (${product.code}) با حکاکی «${engraving}» و ${giftBox} و درخواست مشاوره تصویری پیام می‌دهم.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#C9A24B] text-[#081C26] font-bold text-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>هماهنگی تحویل یا تماس تصویری در واتساپ</span>
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setReserved(true)}
              className="py-3.5 bg-[#C9A24B] text-[#081C26] font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#E7CF8E]"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>رزرو بیعانه و خرید</span>
            </button>
            <button
              type="button"
              onClick={() => setReserved(true)}
              className="py-3.5 border border-[#C9A24B]/60 text-[#F5EFE2] font-bold text-xs hover:bg-white/5"
            >
              درخواست تماس تصویری
            </button>
          </div>
        )}
      </div>
    </Drawer>
  );
}
