import React, { useState } from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CheckCircle2, Trash2, ZoomIn } from "lucide-react";
import { DIGITAL_CONFIG } from "../config";
import { formatToman, toFa } from "../../../shared/utils/persian";
import { Drawer, SafeImage } from "../../../shared/components/UiPrimitives";

export type DigitalProduct = (typeof DIGITAL_CONFIG.products)[number];

export function DigitalConfigurator({
  onAddConfigured,
}: {
  onAddConfigured: (name: string, price: number) => void;
}) {
  const swatches = [
    { id: "silver", name: "تیتانیوم نقره‌ای", hex: "#D1D5DB" },
    { id: "natural", name: "تیتانیوم خاکی", hex: "#A8A29E" },
    { id: "black", name: "تیتانیوم گرافیتی", hex: "#334155" },
  ];
  const storages = [
    { label: "۲۵۶ گیگابایت · رم ۱۲", delta: 0 },
    { label: "۵۱۲ گیگابایت · رم ۱۶", delta: 8900000 },
    { label: "۱ ترابایت · رم ۱۶", delta: 17500000 },
  ];

  const [selectedColor, setSelectedColor] = useState(swatches[0]);
  const [selectedStorage, setSelectedStorage] = useState(storages[0]);
  const [months, setMonths] = useState<6 | 12 | 18>(12);
  const [downPaymentPercent, setDownPaymentPercent] = useState<20 | 35 | 50>(35);
  const [tradeInModel, setTradeInModel] = useState("بدون تعویض");

  const tradeValues: Record<string, number> = {
    "بدون تعویض": 0,
    "گوشی پرچم‌دار نسل قبل (سالم)": 24000000,
    "گوشی میان‌رده سالم": 13500000,
  };

  const basePrice = DIGITAL_CONFIG.products[0].price;
  const totalWithSpec = Math.max(0, basePrice + selectedStorage.delta - (tradeValues[tradeInModel] || 0));
  const downPayment = Math.round(totalWithSpec * (downPaymentPercent / 100));
  const financedAmount = Math.max(0, totalWithSpec - downPayment);
  const monthlyRate = months === 6 ? 1.08 : months === 12 ? 1.17 : 1.26;
  const monthlyPayment = Math.round((financedAmount * monthlyRate) / months);

  return (
    <div className="rounded-2xl bg-white text-slate-900 border border-slate-200 overflow-hidden">
      <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-black text-sm md:text-base text-slate-900">
          محاسبه‌گر آنلاین خرید اقساطی ۴ تا ۱۸ ماهه
        </h3>
        <span className="text-xs text-[#1653E0] font-bold">
          تا ۵۰ میلیون تومان اعتبار خرید کالای دیجیتال
        </span>
      </div>

      <div className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-slate-200">
        <div className="lg:col-span-7 p-6 space-y-5">
          <div>
            <p className="text-xs font-bold text-slate-700 mb-2">رنگ بدنه: {selectedColor.name}</p>
            <div className="flex flex-wrap gap-2">
              {swatches.map((sw) => (
                <button
                  key={sw.id}
                  type="button"
                  onClick={() => setSelectedColor(sw)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-medium ${
                    selectedColor.id === sw.id
                      ? "border-[#1653E0] bg-blue-50 text-[#1653E0]"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-slate-300"
                    style={{ backgroundColor: sw.hex }}
                  />
                  <span>{sw.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-slate-700 mb-2">ظرفیت حافظه</p>
            <div className="grid sm:grid-cols-3 gap-2">
              {storages.map((st) => (
                <button
                  key={st.label}
                  type="button"
                  onClick={() => setSelectedStorage(st)}
                  className={`p-2.5 rounded-lg border text-xs font-bold text-right ${
                    selectedStorage.label === st.label
                      ? "bg-[#0C1F4A] text-white border-[#0C1F4A]"
                      : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">طرح تعویض دستگاه کارکرده</label>
              <select
                value={tradeInModel}
                onChange={(e) => setTradeInModel(e.target.value)}
                className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-xs font-medium text-slate-900"
              >
                {Object.keys(tradeValues).map((k) => (
                  <option key={k} value={k}>
                    {k} {tradeValues[k] > 0 ? `(-${formatToman(tradeValues[k])})` : ""}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">درصد پیش‌پرداخت</label>
              <div className="grid grid-cols-3 gap-1.5">
                {([20, 35, 50] as const).map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setDownPaymentPercent(pct)}
                    className={`h-10 rounded-lg border text-xs font-bold ${
                      downPaymentPercent === pct
                        ? "bg-[#1653E0] text-white border-[#1653E0]"
                        : "bg-white border-slate-300 text-slate-700"
                    }`}
                  >
                    {toFa(pct)}٪
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-slate-700 mb-2">تعداد اقساط</p>
            <div className="grid grid-cols-3 gap-2">
              {([6, 12, 18] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMonths(m)}
                  className={`py-2 rounded-lg border text-xs font-bold ${
                    months === m
                      ? "bg-[#0C1F4A] text-white border-[#0C1F4A]"
                      : "bg-white border-slate-300 text-slate-700"
                  }`}
                >
                  {toFa(m)} ماهه
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 bg-slate-50/70 flex flex-col justify-between gap-6">
          <div className="space-y-3 text-xs">
            <p className="font-bold text-sm text-slate-900 pb-2 border-b border-slate-200">
              محاسبه قسط نهایی
            </p>
            <div className="flex justify-between">
              <span className="text-slate-600">مبلغ کل دستگاه</span>
              <span className="font-bold tabular-nums">{formatToman(totalWithSpec)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">پیش‌پرداخت ({toFa(downPaymentPercent)}٪)</span>
              <span className="font-bold tabular-nums">{formatToman(downPayment)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">مانده تسهیلات</span>
              <span className="font-bold tabular-nums">{formatToman(financedAmount)}</span>
            </div>
            <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
              <span className="font-bold text-slate-800">قسط ماهانه ({toFa(months)} ماه)</span>
              <span className="text-xl font-black text-[#1653E0] tabular-nums">
                {formatToman(monthlyPayment)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onAddConfigured(
                `${DIGITAL_CONFIG.products[0].name} (${selectedColor.name} · ${selectedStorage.label})`,
                totalWithSpec
              )
            }
            className="w-full py-3 rounded-xl bg-[#1653E0] text-white font-bold text-sm hover:bg-[#0C1F4A] transition-colors"
          >
            ثبت سفارش و دریافت اعتبار
          </button>
        </div>
      </div>
    </div>
  );
}

export function DigitalProductDetailDrawer({
  product,
  onClose,
  onAddToCart,
}: {
  product: DigitalProduct | null;
  onClose: () => void;
  onAddToCart: (name: string, price: number) => void;
}) {
  const [tab, setTab] = useState<"specs" | "history" | "reviews">("specs");
  const [zoom, setZoom] = useState(false);

  if (!product) return null;

  return (
    <Drawer
      open={Boolean(product)}
      onClose={onClose}
      title={product.name}
      className="bg-white text-slate-900"
    >
      <div className="space-y-5">
        <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
          <div
            className="aspect-[4/3] overflow-hidden transition-transform duration-300"
            style={{ transform: `scale(${zoom ? 1.25 : 1})` }}
          >
            <SafeImage src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="p-2.5 flex items-center justify-between gap-2 text-xs border-t border-slate-200 bg-white">
            <span className="text-slate-500">گارانتی ۱۸ ماهه شرکتی · موجود</span>
            <button
              type="button"
              onClick={() => setZoom((z) => !z)}
              className="px-2.5 py-1 rounded border border-slate-200 text-slate-700 font-medium inline-flex items-center gap-1 hover:bg-slate-50"
            >
              <ZoomIn className="w-3.5 h-3.5 text-[#1653E0]" />
              <span>{zoom ? "نمای عادی" : "بزرگ‌نمایی"}</span>
            </button>
          </div>
        </div>

        <div className="flex items-baseline justify-between border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs text-slate-500">{product.brand} · {product.category}</p>
            <p className="text-2xl font-black text-slate-900 tabular-nums mt-1">
              {formatToman(product.price)}
            </p>
          </div>
          <span className="text-xs font-medium text-slate-600">
            امتیاز {toFa(product.rating)} از ۵ ({toFa(product.reviewsCount)} نظر)
          </span>
        </div>

        <div className="grid grid-cols-3 border-b border-slate-200 text-xs font-bold">
          {[
            { id: "specs", label: "مشخصات فنی" },
            { id: "history", label: "نمودار قیمت" },
            { id: "reviews", label: "ضمانت اصالت" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as "specs" | "history" | "reviews")}
              className={`py-2.5 border-b-2 transition-colors ${
                tab === t.id
                  ? "border-[#1653E0] text-[#1653E0]"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "specs" && (
          <table className="w-full text-xs border-collapse">
            <tbody className="divide-y divide-slate-200">
              {Object.entries(product.specs).map(([k, v]) => (
                <tr key={k}>
                  <td className="py-2.5 text-slate-500 font-mono-tech uppercase">{k}</td>
                  <td className="py-2.5 font-bold text-left text-slate-900">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {tab === "history" && (
          <div className="h-48 p-3 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-[11px] text-slate-500 mb-2">روند قیمت ۴ ماه اخیر (میلیون تومان)</p>
            <ResponsiveContainer width="100%" height="85%">
              <LineChart data={product.priceHistory}>
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} domain={["auto", "auto"]} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#ffffff", border: "1px solid #1653E0", fontSize: "12px", color: "#0f172a" }}
                />
                <Line type="monotone" dataKey="price" stroke="#1653E0" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {tab === "reviews" && (
          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <p className="font-bold text-slate-900">ضمانت سلامت فیزیکی و اصالت</p>
              <p className="text-slate-600 mt-1">تمامی کالاها با ۷ روز مهلت تست فیزیکی و ۱۸ ماه گارانتی رسمی شرکتی عرضه می‌شوند.</p>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            onAddToCart(product.name, product.price);
            onClose();
          }}
          className="w-full py-3 rounded-xl bg-[#1653E0] text-white font-bold text-sm hover:bg-[#0C1F4A] transition-colors"
        >
          افزودن به سبد خرید
        </button>
      </div>
    </Drawer>
  );
}

export function DigitalCartDrawer({
  open,
  onClose,
  items,
  onAddAccessory,
  onRemoveItem,
  onClear,
}: {
  open: boolean;
  onClose: () => void;
  items: { id: string; name: string; price: number }[];
  onAddAccessory: (name: string, price: number) => void;
  onRemoveItem: (id: string) => void;
  onClear: () => void;
}) {
  const [checkedOut, setCheckedOut] = useState(false);
  const total = items.reduce((s, i) => s + i.price, 0);

  return (
    <Drawer
      open={open}
      onClose={() => {
        setCheckedOut(false);
        onClose();
      }}
      title="سبد خرید آرکا مال"
      className="bg-white text-slate-900"
    >
      {checkedOut ? (
        <div className="py-12 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h4 className="text-xl font-bold text-slate-900">سفارش شما ثبت شد</h4>
          <p className="text-xs text-slate-500">کد رهگیری و شماره بارنامه برای شما پیامک می‌شود.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {items.length === 0 ? (
            <p className="text-center text-sm text-slate-500 py-10">سبد خرید شما در حال حاضر خالی است.</p>
          ) : (
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {items.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900 truncate">{item.name}</p>
                    <p className="text-[#1653E0] font-bold tabular-nums mt-0.5">{formatToman(item.price)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label="حذف"
                    className="p-1.5 text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-2.5">
            <p className="text-xs font-bold text-slate-700">اقلام جانبی پیشنهادی</p>
            {DIGITAL_CONFIG.accessories.map((acc) => (
              <div
                key={acc.id}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 text-xs"
              >
                <div>
                  <p className="font-bold text-slate-900">{acc.name}</p>
                  <p className="text-slate-500 tabular-nums mt-0.5">{formatToman(acc.price)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onAddAccessory(acc.name, acc.price)}
                  className="px-3 py-1.5 rounded-lg bg-[#0C1F4A] text-white font-bold shrink-0 hover:bg-[#1653E0]"
                >
                  افزودن
                </button>
              </div>
            ))}
          </div>

          {items.length > 0 ? (
            <div className="pt-4 border-t border-slate-200 space-y-4">
              <div className="flex justify-between font-bold text-slate-900">
                <span className="text-sm">جمع کل پرداختی</span>
                <span className="text-lg text-[#1653E0] tabular-nums">{formatToman(total)}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClear();
                  setCheckedOut(true);
                }}
                className="w-full py-3 rounded-xl bg-[#1653E0] text-white font-bold text-sm hover:bg-[#0C1F4A]"
              >
                ادامه و ثبت سفارش
              </button>
            </div>
          ) : null}
        </div>
      )}
    </Drawer>
  );
}
