import React, { useState } from "react";
import { Droplets, Eye, Layers, Sparkles, Sun, Trash2 } from "lucide-react";
import { LIQUID_CONFIG, LiquidProduct } from "../config";
import { Drawer, SafeImage } from "../../../shared/components/UiPrimitives";
import { formatToman, toFa } from "../../../shared/utils/persian";

export function LiquidRefractionFilterSvg() {
  return (
    <svg aria-hidden="true" className="absolute w-0 h-0 overflow-hidden pointer-events-none">
      <defs>
        <filter id="arka-liquid-refract" x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.014 0.022"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="16"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

export function LiquidRefractionLab({
  onSelectRecommended,
}: {
  onSelectRecommended: (p: LiquidProduct) => void;
}) {
  const [ior, setIor] = useState(1.52);
  const [frost, setFrost] = useState(18);
  const [causticMode, setCausticMode] = useState<"aqua" | "amber" | "cobalt">("aqua");

  const modePalettes = {
    aqua: {
      label: "آکوامارین یخی",
      orb1: "rgba(6, 182, 212, 0.72)",
      orb2: "rgba(56, 189, 248, 0.65)",
      recId: "liq-1",
    },
    amber: {
      label: "کهربایی غروب",
      orb1: "rgba(245, 158, 11, 0.7)",
      orb2: "rgba(236, 72, 153, 0.45)",
      recId: "liq-3",
    },
    cobalt: {
      label: "کبالت عمیق",
      orb1: "rgba(37, 99, 235, 0.72)",
      orb2: "rgba(20, 184, 166, 0.55)",
      recId: "liq-4",
    },
  };

  const currentPalette = modePalettes[causticMode];
  const recommended =
    LIQUID_CONFIG.products.find((p) => p.id === currentPalette.recId) || LIQUID_CONFIG.products[0];

  const bendStrength = Math.round((ior - 1.3) * 45);

  return (
    <div className="liquid-glass-panel rounded-[32px] p-6 md:p-10 grid lg:grid-cols-12 gap-8 items-center">
      <div className="lg:col-span-6 space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-bold text-[#0284C7] inline-flex items-center gap-1.5">
            <Droplets className="w-4 h-4" />
            <span>آزمایشگاه زنده شکست نور و متریال اپتیکی</span>
          </p>
          <h2 className="text-2xl md:text-3xl font-black text-[#08182B]">
            شبیه‌ساز عدسی شیشه مایع
          </h2>
          <p className="text-xs sm:text-sm text-[#08182B]/75 leading-relaxed">
            ضریب شکست نور (IOR) و میزان مه سطحی را تغییر دهید تا اثر خم‌شدگی نور پس‌زمینه پشت لایه شیشه مایع و محصول متناسب را ببینید.
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-bold">
              <span>ضریب شکست نور (IOR)</span>
              <span className="font-mono-tech text-[#0284C7] tabular-nums">n = {ior.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={1.33}
              max={1.77}
              step={0.01}
              value={ior}
              onChange={(e) => setIor(Number(e.target.value))}
              className="w-full accent-[#0284C7]"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-bold">
              <span>درجه مات‌شدگی سطح (Frost Blur)</span>
              <span className="font-mono-tech text-[#0284C7] tabular-nums">{toFa(frost)}px</span>
            </div>
            <input
              type="range"
              min={4}
              max={32}
              step={2}
              value={frost}
              onChange={(e) => setFrost(Number(e.target.value))}
              className="w-full accent-[#0284C7]"
            />
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {(["aqua", "amber", "cobalt"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setCausticMode(key)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  causticMode === key
                    ? "bg-[#08182B] text-white shadow-sm"
                    : "bg-white/75 text-[#08182B] border border-[#08182B]/15 hover:bg-white"
                }`}
              >
                {modePalettes[key].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Refractive Lens Preview Box */}
      <div className="lg:col-span-6">
        <div className="relative rounded-[28px] overflow-hidden border border-white/80 bg-[#08182B] min-h-[290px] p-6 flex items-center justify-center">
          {/* Refracted Background Light Orbs */}
          <div
            aria-hidden="true"
            className="liquid-refract-lens absolute inset-0 pointer-events-none transition-all duration-500"
            style={{
              transform: `scale(${1 + bendStrength * 0.008})`,
            }}
          >
            <div
              className="w-56 h-56 rounded-full absolute -top-10 -right-8 blur-2xl"
              style={{ background: currentPalette.orb1 }}
            />
            <div
              className="w-60 h-60 rounded-full absolute -bottom-12 -left-8 blur-2xl"
              style={{ background: currentPalette.orb2 }}
            />
          </div>

          {/* Floating Liquid Glass Card inside Light Field */}
          <div
            className="relative z-10 w-full rounded-[24px] p-5 border border-white/70 text-[#08182B] space-y-4 transition-all"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.82) 0%, rgba(235,248,255,0.68) 100%)",
              backdropFilter: `blur(${frost}px) saturate(190%)`,
              WebkitBackdropFilter: `blur(${frost}px) saturate(190%)`,
              boxShadow: "inset 0 1.5px 1px rgba(255,255,255,0.95), 0 18px 36px rgba(0,0,0,0.35)",
            }}
          >
            <div className="flex items-center justify-between text-[11px] font-bold">
              <span className="inline-flex items-center gap-1.5 text-[#0284C7]">
                <Sun className="w-3.5 h-3.5" />
                <span>پیشنهاد متریال متناسب</span>
              </span>
              <span className="font-mono-tech text-[#08182B]/70">{recommended.iorSpec}</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-white">
                <SafeImage src={recommended.image} alt={recommended.name} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <h3 className="font-black text-sm text-[#08182B] line-clamp-2">{recommended.name}</h3>
                <p className="text-[11px] text-[#08182B]/75">{recommended.material}</p>
                <p className="text-sm font-black text-[#0284C7] tabular-nums">{formatToman(recommended.price)}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectRecommended(recommended)}
              className="w-full py-2.5 rounded-full bg-[#08182B] text-white text-xs font-bold hover:bg-[#0284C7] transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>مشاهده مشخصات و انتخاب فینیش</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LiquidProductDrawer({
  product,
  selectedFinish,
  onSelectFinish,
  onClose,
  onAddToBag,
}: {
  product: LiquidProduct | null;
  selectedFinish?: string;
  onSelectFinish: (id: string, finish: string) => void;
  onClose: () => void;
  onAddToBag: (label: string, price: number) => void;
}) {
  if (!product) return null;
  const activeFinish = selectedFinish || product.finishes[0]?.name || "شفاف";

  return (
    <Drawer
      open={Boolean(product)}
      onClose={onClose}
      title={product.name}
      className="bg-[#F4F9FD] text-[#08182B]"
    >
      <div className="space-y-5 py-2">
        <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white shadow-sm">
          <SafeImage src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div className="flex items-center justify-between text-xs font-bold text-[#0284C7]">
          <span>{product.category}</span>
          <span className="font-mono-tech">{product.code} · {product.iorSpec}</span>
        </div>

        <p className="text-xs sm:text-sm text-[#08182B]/80 leading-relaxed">{product.summary}</p>

        <div className="p-4 rounded-2xl bg-white border border-[#08182B]/10 space-y-2 text-xs">
          <p className="font-bold text-[#08182B] inline-flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-[#0284C7]" />
            <span>متریال ساخت</span>
          </p>
          <p className="text-[#08182B]/75">{product.material}</p>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-bold">انتخاب فینیش شیشه: {activeFinish}</p>
          <div className="flex flex-wrap gap-2">
            {product.finishes.map((fn) => (
              <button
                key={fn.name}
                type="button"
                onClick={() => onSelectFinish(product.id, fn.name)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold border inline-flex items-center gap-2 ${
                  activeFinish === fn.name
                    ? "bg-[#08182B] text-white border-[#08182B]"
                    : "bg-white text-[#08182B] border-[#08182B]/15"
                }`}
              >
                <span className="w-3 h-3 rounded-full border border-black/15" style={{ backgroundColor: fn.hex }} />
                <span>{fn.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-[#08182B]/12 flex items-center justify-between gap-4">
          <div>
            {product.oldPrice > product.price ? (
              <span className="text-xs text-[#08182B]/45 line-through tabular-nums block">
                {formatToman(product.oldPrice)}
              </span>
            ) : null}
            <strong className="text-lg font-black text-[#0284C7] tabular-nums">
              {formatToman(product.price)}
            </strong>
          </div>
          <button
            type="button"
            onClick={() => {
              onAddToBag(`${product.name} (${activeFinish})`, product.price);
              onClose();
            }}
            className="px-6 py-3 rounded-full bg-[#0284C7] text-white text-xs font-bold hover:bg-[#08182B] transition-colors inline-flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>افزودن به سبد</span>
          </button>
        </div>
      </div>
    </Drawer>
  );
}

export function LiquidCartDrawer({
  open,
  onClose,
  items,
  onRemove,
  onClear,
}: {
  open: boolean;
  onClose: () => void;
  items: { id: string; name: string; price: number }[];
  onRemove: (id: string) => void;
  onClear: () => void;
}) {
  const [checkedOut, setCheckedOut] = useState(false);
  const total = items.reduce((s, i) => s + i.price, 0);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={`سبد خرید گلس استور (${toFa(items.length)})`}
      className="bg-[#F4F9FD] text-[#08182B]"
    >
      {checkedOut ? (
        <div className="py-12 text-center space-y-4">
          <Sparkles className="w-12 h-12 text-[#0284C7] mx-auto" />
          <h4 className="text-lg font-black">سفارش گالری گلس ثبت شد</h4>
          <p className="text-xs text-[#08182B]/75 leading-relaxed">
            بسته‌بندی ایمن فوم دوطبقه و بیمه شکستگی برای سفارش شما فعال گردید.
          </p>
          <button
            type="button"
            onClick={() => {
              setCheckedOut(false);
              onClose();
            }}
            className="px-6 py-2.5 rounded-full bg-[#08182B] text-white text-xs font-bold"
          >
            بازگشت به فروشگاه
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="py-16 text-center space-y-2 text-xs text-[#08182B]/65">
          <p className="font-bold text-sm text-[#08182B]">سبد خرید شما هنوز خالی است</p>
          <p>یکی از قطعات آکوستیک شفاف یا چراغ‌های اپتیکی را انتخاب کنید.</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-2.5">
            {items.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-2xl bg-white border border-[#08182B]/10 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-bold text-[#08182B]">{item.name}</p>
                  <p className="text-xs font-black text-[#0284C7] tabular-nums mt-1">
                    {formatToman(item.price)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label="حذف"
                  className="w-8 h-8 rounded-full bg-[#EEF5FB] text-rose-600 flex items-center justify-center shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#08182B]/12 space-y-3">
            <div className="flex items-center justify-between text-sm font-black">
              <span>مبلغ قابل پرداخت</span>
              <span className="text-[#0284C7] tabular-nums">{formatToman(total)}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClear();
                setCheckedOut(true);
              }}
              className="w-full py-3.5 rounded-full bg-[#08182B] text-white font-bold text-xs hover:bg-[#0284C7] transition-colors"
            >
              تایید و ارسال با بیمه شکستگی
            </button>
          </div>
        </div>
      )}
    </Drawer>
  );
}
