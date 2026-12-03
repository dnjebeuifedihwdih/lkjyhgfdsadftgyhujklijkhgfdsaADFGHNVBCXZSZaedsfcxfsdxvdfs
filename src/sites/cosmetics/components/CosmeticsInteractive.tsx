import React, { useState } from "react";
import { Check, CheckCircle2, ShoppingBag, Trash2 } from "lucide-react";
import { COSMETICS_CONFIG } from "../config";
import { formatToman, toFa } from "../../../shared/utils/persian";
import { Drawer, SafeImage } from "../../../shared/components/UiPrimitives";

export type CosmeticProduct = (typeof COSMETICS_CONFIG.products)[number];

export function SkinRoutineBuilder({
  onAddBundle,
}: {
  onAddBundle: (title: string, discountedPrice: number) => void;
}) {
  const [selectedRoutineId, setSelectedRoutineId] = useState(COSMETICS_CONFIG.routines[0].id);
  const routine =
    COSMETICS_CONFIG.routines.find((r) => r.id === selectedRoutineId) || COSMETICS_CONFIG.routines[0];

  const rawSum = routine.steps.reduce((acc, s) => acc + s.price, 0);
  const discountedSum = Math.round(rawSum * 0.85);

  return (
    <div className="rounded-2xl bg-white border border-zinc-200 p-6 md:p-8">
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs text-[#9F1239] font-bold">پکیج روتین سه‌مرحله‌ای با ۱۵٪ تخفیف</p>
          <h2 className="text-xl md:text-2xl font-black text-[#171416]">
            چیدمان روتین اختصاصی پوست شما
          </h2>
          <p className="text-xs text-zinc-600 leading-relaxed">
            نوع پوست یا هدف مراقبتی امروزتان را انتخاب کنید تا سه محصول هماهنگ با تخفیف ویژه ست آماده شود.
          </p>

          <div className="space-y-2 pt-1">
            {COSMETICS_CONFIG.routines.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRoutineId(r.id)}
                className={`w-full py-3 px-4 rounded-xl text-right text-xs font-bold border flex items-center justify-between transition-colors ${
                  selectedRoutineId === r.id
                    ? "bg-[#9F1239] text-white border-[#9F1239]"
                    : "bg-[#F8F7F8] text-[#171416] border-zinc-200 hover:border-zinc-300"
                }`}
              >
                <span>{r.label}</span>
                {selectedRoutineId === r.id ? <Check className="w-4 h-4" /> : null}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#F8F7F8] rounded-xl border border-zinc-200 p-5 md:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200">
            <h3 className="font-bold text-sm md:text-base text-[#171416]">{routine.label}</h3>
            <span className="px-2.5 py-1 rounded-md bg-rose-100 text-[#9F1239] text-[11px] font-bold">
              ۱۵٪ تخفیف ست کامل
            </span>
          </div>

          <p className="text-xs text-zinc-600">{routine.summary}</p>

          <div className="divide-y divide-zinc-200 bg-white rounded-lg border border-zinc-200 px-4">
            {routine.steps.map((st) => (
              <div key={st.step} className="py-3 flex items-center justify-between gap-4 text-xs">
                <div>
                  <span className="text-[11px] text-zinc-500 block">{st.step}</span>
                  <span className="font-bold text-[#171416]">{st.product}</span>
                </div>
                <span className="tabular-nums font-bold text-[#171416] shrink-0">
                  {formatToman(st.price)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs text-zinc-400 line-through tabular-nums block">
                {formatToman(rawSum)}
              </span>
              <strong className="text-lg font-black text-[#9F1239] tabular-nums">
                {formatToman(discountedSum)}
              </strong>
            </div>
            <button
              type="button"
              onClick={() => onAddBundle(`ست کامل ${routine.label} (۱۵٪ تخفیف)`, discountedSum)}
              className="px-6 py-3 rounded-xl bg-[#171416] text-white text-xs font-bold hover:bg-[#9F1239] transition-colors whitespace-nowrap"
            >
              افزودن کل ست به سبد خرید
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CosmeticsProductDrawer({
  product,
  selectedShade,
  onSelectShade,
  onClose,
  onAddToBag,
}: {
  product: CosmeticProduct | null;
  selectedShade?: string;
  onSelectShade: (productId: string, shadeName: string) => void;
  onClose: () => void;
  onAddToBag: (name: string, price: number) => void;
}) {
  if (!product) return null;

  const activeShadeName =
    product.shades.length > 0 ? selectedShade || product.shades[0].name : "";
  const discountPct =
    product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;

  return (
    <Drawer
      open={Boolean(product)}
      onClose={onClose}
      title={product.name}
      className="bg-white text-[#171416]"
    >
      <div className="space-y-5">
        <div className="aspect-[4/3] rounded-xl bg-[#F8F7F8] border border-zinc-200 overflow-hidden">
          <SafeImage src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div className="flex items-baseline justify-between gap-3 border-b border-zinc-200 pb-4">
          <div>
            <p className="text-xs text-zinc-500">{product.brand} · {product.volume}</p>
            <p className="text-2xl font-black text-[#171416] tabular-nums mt-1">
              {formatToman(product.price)}
            </p>
          </div>
          {discountPct > 0 ? (
            <div className="text-left">
              <span className="inline-block px-2 py-0.5 rounded bg-rose-600 text-white text-[11px] font-bold">
                {toFa(discountPct)}٪ تخفیف
              </span>
              <span className="block text-xs text-zinc-400 line-through tabular-nums mt-1">
                {formatToman(product.oldPrice)}
              </span>
            </div>
          ) : null}
        </div>

        {product.shades.length > 0 ? (
          <div className="space-y-2">
            <p className="text-xs font-bold">
              رنگ انتخاب‌شده: <span className="text-[#9F1239]">{activeShadeName}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.shades.map((sh) => {
                const isSelected = activeShadeName === sh.name;
                return (
                  <button
                    key={sh.name}
                    type="button"
                    onClick={() => onSelectShade(product.id, sh.name)}
                    className={`px-3 py-2 rounded-lg border text-xs font-bold flex items-center gap-2 ${
                      isSelected ? "border-[#171416] bg-[#F8F7F8]" : "border-zinc-200"
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/15"
                      style={{ backgroundColor: sh.hex }}
                    />
                    <span>{sh.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        <div className="space-y-3 text-xs leading-relaxed">
          <div className="p-3.5 rounded-lg bg-[#F8F7F8]">
            <p className="font-bold text-[#171416] mb-1">ترکیبات فعال</p>
            <p className="text-zinc-600">{product.keyIngredient}</p>
          </div>
          <div className="p-3.5 rounded-lg bg-[#F8F7F8]">
            <p className="font-bold text-[#171416] mb-1">نحوه مصرف</p>
            <p className="text-zinc-600">{product.usage}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            const label = activeShadeName ? `${product.name} (${activeShadeName})` : product.name;
            onAddToBag(label, product.price);
            onClose();
          }}
          className="w-full py-3.5 rounded-xl bg-[#9F1239] text-white font-bold text-sm hover:bg-[#171416] transition-colors"
        >
          افزودن به سبد خرید
        </button>
      </div>
    </Drawer>
  );
}

export function CosmeticsBagDrawer({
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
  const [giftWrap, setGiftWrap] = useState(true);
  const total = items.reduce((s, i) => s + i.price, 0);
  const freeLimit = COSMETICS_CONFIG.brand.freeShippingThreshold;
  const qualifiesFree = total >= freeLimit;

  return (
    <Drawer
      open={open}
      onClose={() => {
        setCheckedOut(false);
        onClose();
      }}
      title="سبد خرید آرکا"
      className="bg-white text-[#171416]"
    >
      {checkedOut ? (
        <div className="py-12 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-[#9F1239] mx-auto" />
          <h4 className="text-xl font-bold">سفارش شما ثبت شد</h4>
          <p className="text-xs text-zinc-600 leading-relaxed">
            همراه این سفارش، دو نمونه تستر سرم آبرسان به‌صورت هدیه ارسال خواهد شد.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="p-3.5 rounded-lg bg-[#F8F7F8] border border-zinc-200 text-xs">
            {qualifiesFree ? (
              <span className="font-bold text-[#171416]">
                ارسال رایگان برای سبد خرید شما فعال شده است.
              </span>
            ) : (
              <span className="text-zinc-600">
                با افزودن {formatToman(freeLimit - total)} دیگر، ارسال سفارش رایگان می‌شود.
              </span>
            )}
          </div>

          {items.length === 0 ? (
            <div className="py-12 text-center space-y-2 text-zinc-500">
              <ShoppingBag className="w-8 h-8 mx-auto opacity-40" />
              <p className="text-sm">سبد خرید شما در حال حاضر خالی است.</p>
            </div>
          ) : (
            <div className="divide-y divide-zinc-200 border-y border-zinc-200">
              {items.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <p className="font-bold truncate">{item.name}</p>
                    <p className="text-[#9F1239] font-bold tabular-nums mt-0.5">
                      {formatToman(item.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label="حذف از سبد"
                    className="p-2 text-zinc-500 hover:text-rose-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <label className="flex items-center justify-between gap-3 p-3.5 rounded-lg border border-zinc-200 text-xs cursor-pointer">
            <span>بسته‌بندی کادویی کاغذ ابریشم (رایگان)</span>
            <input
              type="checkbox"
              checked={giftWrap}
              onChange={(e) => setGiftWrap(e.target.checked)}
              className="accent-[#9F1239] w-4 h-4"
            />
          </label>

          {items.length > 0 ? (
            <div className="space-y-4 pt-2">
              <div className="flex justify-between font-bold text-sm">
                <span>جمع کل ({toFa(items.length)} قلم)</span>
                <span className="text-lg font-black tabular-nums">{formatToman(total)}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClear();
                  setCheckedOut(true);
                }}
                className="w-full py-3.5 rounded-xl bg-[#9F1239] text-white font-bold text-sm hover:bg-[#171416] transition-colors"
              >
                ثبت نهایی سفارش
              </button>
            </div>
          ) : null}
        </div>
      )}
    </Drawer>
  );
}
