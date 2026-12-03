import React, { useEffect, useState } from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CheckCircle2, Pause, Play, RotateCcw } from "lucide-react";
import { CAFE_CONFIG } from "../config";
import { formatToman, toFa } from "../../../shared/utils/persian";
import { Drawer } from "../../../shared/components/UiPrimitives";

export function BrewCalculatorLab() {
  const methods = [
    { id: "v60", label: "V60 پور‌اور", temp: 93, timeSec: 170, grind: "متوسط رو به ریز" },
    { id: "chemex", label: "کمکس کلاسیک", temp: 94, timeSec: 230, grind: "متوسط رو به درشت" },
    { id: "french", label: "فرنچ‌پرس", temp: 95, timeSec: 240, grind: "درشت" },
    { id: "espresso", label: "اسپرسو خانگی", temp: 92, timeSec: 29, grind: "خیلی ریز" },
  ] as const;

  const [methodId, setMethodId] = useState<(typeof methods)[number]["id"]>("v60");
  const [cups, setCups] = useState(2);
  const [strength, setStrength] = useState<"light" | "balanced" | "bold">("balanced");
  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const method = methods.find((m) => m.id === methodId) || methods[0];
  const ratio =
    methodId === "espresso"
      ? strength === "light"
        ? 2.4
        : strength === "balanced"
        ? 2.0
        : 1.7
      : strength === "light"
      ? 17
      : strength === "balanced"
      ? 15
      : 13;

  const coffeeGrams = methodId === "espresso" ? cups * 18 : cups * 15;
  const waterMl = Math.round(coffeeGrams * ratio);
  const bloomWater = methodId === "espresso" ? Math.round(waterMl * 0.25) : coffeeGrams * 2;

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev >= method.timeSec) {
          setTimerRunning(false);
          return method.timeSec;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, method.timeSec]);

  useEffect(() => {
    setTimerRunning(false);
    setElapsed(0);
  }, [methodId]);

  return (
    <div className="bg-[#EDE6D9] border border-[#3E271E]/25 p-6 md:p-10">
      <div className="border-b border-[#3E271E]/20 pb-5 mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-[#243A2E]">برگه دستور دم‌آوری باریستا</p>
          <h3 className="font-classic-display text-3xl md:text-4xl font-bold text-[#3E271E] mt-1">
            فرمول دقیق فنجان ایده‌آل در خانه
          </h3>
        </div>
        <span className="text-xs text-[#3E271E]/75">نسبت قهوه به آب: ۱ به {toFa(ratio)}</span>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-xs font-bold text-[#3E271E] mb-2">روش دم‌آوری</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#3E271E]/25 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-[#3E271E]/20 bg-[#FAF7F2]">
              {methods.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMethodId(m.id)}
                  className={`py-3 px-2 text-xs font-bold transition-colors ${
                    methodId === m.id
                      ? "bg-[#243A2E] text-[#FAF7F2]"
                      : "text-[#3E271E] hover:bg-black/5"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-bold text-[#3E271E] mb-2">تعداد فنجان / شات</p>
              <div className="grid grid-cols-4 border border-[#3E271E]/25 divide-x divide-x-reverse divide-[#3E271E]/20 bg-[#FAF7F2]">
                {[1, 2, 3, 4].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCups(c)}
                    className={`py-2.5 text-xs font-bold ${
                      cups === c ? "bg-[#3E271E] text-[#FAF7F2]" : "text-[#3E271E]"
                    }`}
                  >
                    {toFa(c)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-[#3E271E] mb-2">غلظت عصاره‌گیری</p>
              <div className="grid grid-cols-3 border border-[#3E271E]/25 divide-x divide-x-reverse divide-[#3E271E]/20 bg-[#FAF7F2]">
                {[
                  { id: "light", label: "لطیف" },
                  { id: "balanced", label: "متعادل" },
                  { id: "bold", label: "غلیظ" },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStrength(s.id as "light" | "balanced" | "bold")}
                    className={`py-2.5 text-xs font-bold ${
                      strength === s.id ? "bg-[#3E271E] text-[#FAF7F2]" : "text-[#3E271E]"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-[#3E271E]/20 pt-4 text-xs space-y-2">
            <div className="flex justify-between">
              <span className="font-bold">۱. شکوفایی (Bloom):</span>
              <span>{toFa(bloomWater)} میلی‌لیتر در {toFa(methodId === "espresso" ? 8 : 40)} ثانیه نخست</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold">۲. تکمیل آب:</span>
              <span>تا {toFa(waterMl)} میلی‌لیتر با دمای {toFa(method.temp)} درجه ({method.grind})</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold">۳. زمان کل دم‌آوری:</span>
              <span>{toFa(method.timeSec)} ثانیه</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          {/* Printed Telemetry Table */}
          <div className="grid grid-cols-3 border border-[#3E271E]/25 divide-x divide-x-reverse divide-[#3E271E]/20 bg-[#FAF7F2] text-center">
            <div className="p-3.5">
              <span className="text-[11px] opacity-65 block">وزن قهوه</span>
              <strong className="text-xl font-black text-[#3E271E] tabular-nums">{toFa(coffeeGrams)}g</strong>
            </div>
            <div className="p-3.5">
              <span className="text-[11px] opacity-65 block">مقدار آب</span>
              <strong className="text-xl font-black text-[#243A2E] tabular-nums">{toFa(waterMl)}ml</strong>
            </div>
            <div className="p-3.5">
              <span className="text-[11px] opacity-65 block">دمای آب</span>
              <strong className="text-xl font-black text-[#3E271E] tabular-nums">{toFa(method.temp)}°C</strong>
            </div>
          </div>

          {/* Crisp Analog Timer Strip */}
          <div className="bg-[#243A2E] text-[#FAF7F2] p-4 flex items-center justify-between gap-4">
            <div>
              <span className="text-[11px] opacity-75 block">تایمر دم‌آوری باریستا</span>
              <span className="font-mono-tech text-2xl font-black tabular-nums">
                {toFa(String(Math.floor(elapsed / 60)).padStart(2, "0"))}:
                {toFa(String(elapsed % 60).padStart(2, "0"))}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTimerRunning((v) => !v)}
                className="px-4 py-2 bg-[#FAF7F2] text-[#243A2E] text-xs font-bold inline-flex items-center gap-1.5"
              >
                {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{timerRunning ? "توقف" : "شروع"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setElapsed(0);
                }}
                aria-label="ریست تایمر"
                className="p-2 border border-white/25 text-white hover:bg-white/10"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-[#FAF7F2] border border-[#3E271E]/20 p-4 h-44">
            <p className="text-[11px] font-bold text-[#3E271E] mb-1.5">منحنی دمای برشته‌کاری درام (°C)</p>
            <ResponsiveContainer width="100%" height="84%">
              <AreaChart data={CAFE_CONFIG.roastCurveData}>
                <XAxis dataKey="minute" stroke="#3E271E" fontSize={10} />
                <YAxis stroke="#3E271E" fontSize={10} domain={[100, 225]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FAF7F2",
                    border: "1px solid #3E271E",
                    fontSize: "11px",
                    color: "#3E271E",
                  }}
                />
                <Area type="monotone" dataKey="beanTemp" stroke="#243A2E" strokeWidth={2} fill="#243A2E" fillOpacity={0.12} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CafeCartDrawer({
  open,
  onClose,
  items,
  subscription,
  onToggleSub,
  onClear,
}: {
  open: boolean;
  onClose: () => void;
  items: { id: string; name: string; price: number }[];
  subscription: boolean;
  onToggleSub: () => void;
  onClear: () => void;
}) {
  const [done, setDone] = useState(false);
  const subtotal = items.reduce((s, i) => s + i.price, 0);
  const finalTotal = subscription ? Math.round(subtotal * 0.85) : subtotal;

  return (
    <Drawer
      open={open}
      onClose={() => {
        setDone(false);
        onClose();
      }}
      title="کیسه سفارش رُستری آرکا"
      className="bg-[#FAF7F2] text-[#3E271E]"
    >
      {done ? (
        <div className="py-12 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-[#243A2E] mx-auto" />
          <h4 className="text-xl font-bold">سفارش شما به بخش برشته‌کاری ارسال شد</h4>
          <p className="text-xs opacity-75 leading-relaxed">
            پاکت‌های قهوه شما با تاریخ رُست امروز آماده و ارسال می‌گردند.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {items.length === 0 ? (
            <p className="text-center text-sm opacity-65 py-10">کیسه سفارش شما خالی است.</p>
          ) : (
            <div className="divide-y divide-[#3E271E]/15 border-y border-[#3E271E]/15">
              {items.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                  <span className="font-bold">{item.name}</span>
                  <span className="font-black text-[#243A2E] tabular-nums shrink-0">
                    {formatToman(item.price)}
                  </span>
                </div>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={onToggleSub}
            className={`w-full p-4 border text-right transition-colors text-xs ${
              subscription
                ? "bg-[#243A2E] text-[#FAF7F2] border-[#243A2E]"
                : "bg-white border-[#3E271E]/25 text-[#3E271E]"
            }`}
          >
            <div className="flex items-center justify-between font-bold">
              <span>ارسال ماهانه منظم (۱۵٪ تخفیف اشتراک)</span>
              <span>{subscription ? "انتخاب شد" : "فعال‌سازی"}</span>
            </div>
            <p className="opacity-75 mt-1">تضمین ارسال دانه تازه‌رُست اول هر ماه</p>
          </button>

          {items.length > 0 ? (
            <div className="pt-4 border-t border-[#3E271E]/20 space-y-4">
              <div className="flex justify-between font-black">
                <span className="text-sm">مبلغ نهایی</span>
                <span className="text-lg text-[#243A2E] tabular-nums">{formatToman(finalTotal)}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClear();
                  setDone(true);
                }}
                className="w-full py-3.5 bg-[#243A2E] text-[#FAF7F2] font-bold text-sm hover:opacity-90"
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
