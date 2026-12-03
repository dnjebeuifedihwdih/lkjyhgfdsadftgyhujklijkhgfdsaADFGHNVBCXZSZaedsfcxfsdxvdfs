import React, { useState } from "react";
import { Check, CheckCircle2, MessageCircle, MoveHorizontal, RotateCcw, Sparkles, X } from "lucide-react";
import { BEAUTY_CONFIG } from "../config";
import { formatToman, toFa } from "../../../shared/utils/persian";

export function BeforeAfterSlider({
  beforeTitle,
  afterTitle,
  beforeNote,
  afterNote,
  palette,
}: {
  beforeTitle: string;
  afterTitle: string;
  beforeNote: string;
  afterNote: string;
  palette: string[];
}) {
  const [pos, setPos] = useState(52);

  return (
    <div className="space-y-4">
      <div
        className="relative h-72 sm:h-80 rounded-3xl overflow-hidden border border-[#1A0F14]/15 select-none"
        data-cursor="drag"
      >
        {/* After Layer */}
        <div
          className="absolute inset-0 p-6 flex flex-col justify-between text-white"
          style={{
            background: `linear-gradient(135deg, ${palette[1] || "#E8546B"}, ${palette[2] || "#1A0F14"})`,
          }}
        >
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="px-3 py-1 rounded-full bg-black/30">نتیجه نهایی · پس از اجرا</span>
            <span className="font-latin-serif italic">After</span>
          </div>
          <div>
            <h4 className="text-xl font-black">{afterTitle}</h4>
            <p className="text-xs sm:text-sm opacity-90 mt-1">{afterNote}</p>
          </div>
        </div>

        {/* Before Layer clipped */}
        <div
          className="absolute inset-0 p-6 flex flex-col justify-between text-[#1A0F14]"
          style={{
            backgroundColor: palette[0] || "#F4EBDD",
            clipPath: `inset(0 ${100 - pos}% 0 0)`,
          }}
        >
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="px-3 py-1 rounded-full bg-[#1A0F14]/10">مرحله آماده‌سازی · پیش از اجرا</span>
          </div>
          <div>
            <h4 className="text-xl font-black">{beforeTitle}</h4>
            <p className="text-xs sm:text-sm opacity-80 mt-1">{beforeNote}</p>
          </div>
        </div>

        {/* Divider Line & Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1A0F14] text-white border-2 border-white flex items-center justify-center shadow-xl">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        <input
          type="range"
          min={8}
          max={92}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="اسلایدر مقایسه قبل و بعد"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        />
      </div>
    </div>
  );
}

export function StyleFinderModal({
  open,
  onClose,
  onBookService,
}: {
  open: boolean;
  onClose: () => void;
  onBookService: (serviceName: string) => void;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  if (!open) return null;

  const questions = BEAUTY_CONFIG.styleQuiz;
  const isDone = step >= questions.length;

  const getWinnerTrait = () => {
    const counts: Record<string, number> = { peach: 0, coral: 0, sage: 0 };
    answers.forEach((t) => {
      counts[t] = (counts[t] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "coral";
  };

  const result = BEAUTY_CONFIG.styleResults[getWinnerTrait()];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="آزمون استایل‌یاب آرکا"
      className="fixed inset-0 z-[9992] bg-[#1A0F14] text-[#F4EBDD] flex flex-col justify-between p-6 md:p-12 overflow-y-auto"
    >
      <div className="max-w-3xl w-full mx-auto flex items-center justify-between gap-4">
        <span className="font-beauty-display text-2xl text-[#F6A87C]">استایل‌یاب آرکا</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن استایل‌یاب"
          className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/10"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-3xl w-full mx-auto my-auto py-8">
        {!isDone ? (
          <div className="space-y-8">
            <div className="flex items-center gap-3 text-xs text-[#F6A87C]">
              <span>پرسش {toFa(step + 1)} از {toFa(questions.length)}</span>
              <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#E8546B] transition-all duration-300"
                  style={{ width: `${((step + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            <h3 className="text-3xl md:text-5xl font-black leading-tight">
              {questions[step].question}
            </h3>

            <div className="grid gap-3.5">
              {questions[step].options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setAnswers((prev) => [...prev, opt.trait]);
                    setStep((s) => s + 1);
                  }}
                  className="w-full text-right p-5 md:p-6 rounded-2xl border border-white/20 hover:border-[#E8546B] hover:bg-white/5 transition-all text-base md:text-lg font-medium flex items-center justify-between gap-4"
                >
                  <span>{opt.label}</span>
                  <Sparkles className="w-5 h-5 text-[#F6A87C] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div
            className="rounded-[32px] p-8 md:p-10 text-[#1A0F14] space-y-6 shadow-2xl"
            style={{ backgroundColor: result.color }}
          >
            <div className="flex items-center justify-between text-xs font-bold opacity-80">
              <span>کارت اختصاصی نتیجه استایل‌یاب</span>
              <span className="font-latin-serif italic">Arka Pop Atelier</span>
            </div>
            <h3 className="text-3xl md:text-5xl font-black">{result.title}</h3>
            <p className="text-base md:text-lg leading-relaxed font-medium">{result.description}</p>
            <div className="p-4 rounded-2xl bg-[#1A0F14]/10 border border-[#1A0F14]/15">
              <p className="text-xs font-bold opacity-70 mb-1">پیشنهاد اختصاصی آتلیه برای شما:</p>
              <p className="text-base font-black">{result.recommendedService}</p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onBookService(result.recommendedService);
                  onClose();
                }}
                className="px-6 py-3.5 rounded-full bg-[#1A0F14] text-[#F4EBDD] font-bold text-sm"
              >
                رزرو این استایل
              </button>
              <button
                type="button"
                onClick={() => {
                  setStep(0);
                  setAnswers([]);
                }}
                className="px-5 py-3.5 rounded-full border border-[#1A0F14]/30 font-bold text-sm inline-flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>تکرار آزمون</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="max-w-3xl w-full mx-auto text-xs text-white/50">
        نتیجه استایل‌یاب هنگام رزرو نوبت به صورت خودکار به کارشناس آتلیه منتقل می‌شود.
      </div>
    </div>
  );
}

export function BeautyBookingWizard({ preselectedService }: { preselectedService?: string }) {
  const [step, setStep] = useState(1);
  const [service, setService] = useState(preselectedService || BEAUTY_CONFIG.servicesIndex[0].title);
  const [stylist, setStylist] = useState(BEAUTY_CONFIG.team[0].name);
  const [date, setDate] = useState("چهارشنبه · ۲۲ اسفند");
  const [time, setTime] = useState("۱۴:۳۰");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const slots = ["۱۰:۳۰", "۱۲:۰۰", "۱۴:۳۰", "۱۶:۳۰", "۱۸:۰۰"];
  const days = ["سه‌شنبه · ۲۱ اسفند", "چهارشنبه · ۲۲ اسفند", "پنج‌شنبه · ۲۳ اسفند", "شنبه · ۲۵ اسفند"];

  const waMessage = encodeURIComponent(
    `سلام آتلیه زیبایی آرکا، درخواست رزرو نوبت دارم:\nنام: ${customerName || "مهمان"}\nتماس: ${customerPhone || "-"}\nخدمت: ${service}\nمتخصص: ${stylist}\nزمان: ${date} ساعت ${time}`
  );
  const waHref = `https://wa.me/${BEAUTY_CONFIG.brand.whatsappPhone}?text=${waMessage}`;

  if (submitted) {
    return (
      <div className="rounded-[28px] bg-[#1A0F14] text-[#F4EBDD] p-8 md:p-10 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-[#8A9A6B] text-white flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <h4 className="text-2xl md:text-3xl font-black">نوبت شما پیش‌رزرو شد!</h4>
        <p className="text-sm text-[#F4EBDD]/80 max-w-md mx-auto leading-relaxed">
          {customerName || "همراه گرامی"}، زمان {date} ساعت {time} با {stylist} برای «{service}» ثبت شد. برای تایید فوری، پیام آماده واتساپ را ارسال کنید.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-full bg-[#E8546B] text-white font-bold text-sm inline-flex items-center gap-2 hover:opacity-90"
          >
            <MessageCircle className="w-4 h-4" />
            <span>ارسال پیام تایید در واتساپ</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setStep(1);
            }}
            className="px-5 py-3.5 rounded-full border border-white/25 text-xs font-bold"
          >
            رزرو نوبت جدید
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[28px] bg-white border border-[#1A0F14]/15 p-6 md:p-8 shadow-sm">
      <div className="flex items-center justify-between gap-2 pb-5 mb-6 border-b border-[#1A0F14]/10 overflow-x-auto no-scrollbar">
        {[
          { n: 1, label: "انتخاب خدمت" },
          { n: 2, label: "انتخاب متخصص" },
          { n: 3, label: "تاریخ و ساعت" },
          { n: 4, label: "مشخصات شما" },
        ].map((item) => (
          <button
            key={item.n}
            type="button"
            onClick={() => setStep(item.n)}
            className={`px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
              step === item.n
                ? "bg-[#E8546B] text-white"
                : step > item.n
                ? "bg-[#8A9A6B]/20 text-[#1A0F14]"
                : "bg-[#F4EBDD] text-[#1A0F14]/60"
            }`}
          >
            {toFa(item.n)}. {item.label}
          </button>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            {BEAUTY_CONFIG.servicesIndex.map((srv) => (
              <button
                key={srv.id}
                type="button"
                onClick={() => {
                  setService(srv.title);
                  setStep(2);
                }}
                className={`p-4 rounded-2xl border text-right transition-all ${
                  service === srv.title
                    ? "border-[#E8546B] bg-[#E8546B]/10"
                    : "border-[#1A0F14]/15 hover:border-[#1A0F14]/40"
                }`}
              >
                <p className="font-bold text-sm">{srv.title}</p>
                <p className="text-xs opacity-70 mt-1 tabular-nums">
                  شروع از {formatToman(srv.startingPrice)} · {srv.duration}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="grid sm:grid-cols-3 gap-3">
          {BEAUTY_CONFIG.team.map((member) => (
            <button
              key={member.id}
              type="button"
              onClick={() => {
                setStylist(member.name);
                setStep(3);
              }}
              className={`p-4 rounded-2xl border text-right transition-all ${
                stylist === member.name
                  ? "border-[#E8546B] bg-[#E8546B]/10"
                  : "border-[#1A0F14]/15 hover:border-[#1A0F14]/40"
              }`}
            >
              <div
                className="w-11 h-11 rounded-full text-white font-bold text-sm flex items-center justify-center mb-3"
                style={{ backgroundColor: member.accent }}
              >
                {member.initials}
              </div>
              <p className="font-bold text-sm">{member.name}</p>
              <p className="text-xs opacity-70 mt-1">{member.role}</p>
            </button>
          ))}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <div>
            <p className="text-xs font-bold mb-2">روز مراجعه:</p>
            <div className="flex flex-wrap gap-2">
              {days.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDate(d)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                    date === d ? "bg-[#1A0F14] text-white border-[#1A0F14]" : "border-[#1A0F14]/20"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold mb-2">ساعت خالی:</p>
            <div className="flex flex-wrap gap-2">
              {slots.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTime(t)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border tabular-nums ${
                    time === t ? "bg-[#E8546B] text-white border-[#E8546B]" : "border-[#1A0F14]/20"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setStep(4)}
            className="px-6 py-3 rounded-full bg-[#1A0F14] text-white text-xs font-bold"
          >
            ادامه به مرحله آخر
          </button>
        </div>
      )}

      {step === 4 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1.5">نام و نام خانوادگی</label>
              <input
                required
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="مثال: سارا محمدی"
                className="w-full h-11 px-4 rounded-xl bg-[#F4EBDD]/60 border border-[#1A0F14]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1.5">شماره موبایل</label>
              <input
                required
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                className="w-full h-11 px-4 rounded-xl bg-[#F4EBDD]/60 border border-[#1A0F14]/20 text-sm"
              />
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#F4EBDD] text-xs flex flex-wrap items-center gap-3">
            <Check className="w-4 h-4 text-[#8A9A6B]" />
            <span>{service}</span>
            <span>·</span>
            <span>{stylist}</span>
            <span>·</span>
            <span>{date} ({time})</span>
          </div>
          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#E8546B] text-white font-bold text-sm hover:opacity-95"
          >
            ثبت نوبت و ساخت پیام واتساپ
          </button>
        </form>
      )}
    </div>
  );
}
