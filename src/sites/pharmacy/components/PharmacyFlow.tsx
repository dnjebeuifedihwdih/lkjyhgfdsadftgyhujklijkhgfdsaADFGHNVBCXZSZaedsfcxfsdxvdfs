import React, { useState } from "react";
import { Camera, CheckCircle2, FileText, MessageCircle, Send, Truck, Upload, X } from "lucide-react";
import { PHARMACY_CONFIG } from "../config";
import { formatToman, toFa } from "../../../shared/utils/persian";
import { Drawer } from "../../../shared/components/UiPrimitives";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export function PrescriptionUploader({
  rxAttached,
  onAttachRx,
}: {
  rxAttached: boolean;
  onAttachRx: (code: string) => void;
}) {
  const [rxCode, setRxCode] = useState("۱۲۳۴۵۶");
  const [nationalId, setNationalId] = useState("");
  const [fileName, setFileName] = useState<string>("");
  const [stage, setStage] = useState(rxAttached ? 2 : 0);

  const stages = ["ارسال نسخه", "بررسی داروساز", "تایید و بسته‌بندی", "تحویل اکسپرس"];

  const submitRx = (e: React.FormEvent) => {
    e.preventDefault();
    setStage(2);
    onAttachRx(fileName || `کد رهگیری ${rxCode}`);
  };

  return (
    <div className="rounded-xl bg-white border border-[#0A352C]/15 p-6 md:p-8 shadow-xs space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0A352C]/10 pb-5">
        <div>
          <p className="text-xs font-bold text-[#0F6E5B]">میز پذیرش الکترونیک نسخه‌ها</p>
          <h3 className="text-xl md:text-2xl font-black text-[#0A352C] mt-1">
            ثبت کد رهگیری یا بارگذاری تصویر نسخه پزشک
          </h3>
        </div>
        {rxAttached ? (
          <span className="px-3.5 py-1.5 rounded-lg bg-[#E6F3EF] border border-[#0F6E5B]/30 text-[#0A352C] text-xs font-bold inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#0F6E5B]" />
            <span>نسخه تایید شد · اقلام نسخه‌ای فعال هستند</span>
          </span>
        ) : (
          <span className="text-xs text-[#0A352C]/60">محرمانه‌سازی داده‌ها مطابق دستورالعمل نظام پزشکی</span>
        )}
      </div>

      {/* Horizontal Clinical Stepper */}
      <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#0A352C]/10 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-[#0A352C]/10 rounded-lg overflow-hidden">
        {stages.map((label, idx) => (
          <div
            key={label}
            className={`px-4 py-3 text-xs font-bold flex items-center gap-2.5 transition-colors ${
              idx <= stage ? "bg-[#E6F3EF] text-[#0A352C]" : "bg-[#F7FAF9] text-[#0A352C]/50"
            }`}
          >
            <span
              className={`w-6 h-6 rounded-md text-xs font-black flex items-center justify-center shrink-0 ${
                idx <= stage ? "bg-[#0F6E5B] text-white" : "bg-white border border-[#0A352C]/15 text-[#0A352C]/50"
              }`}
            >
              {toFa(idx + 1)}
            </span>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <form onSubmit={submitRx} className="grid md:grid-cols-12 gap-3.5 items-end">
        <div className="md:col-span-3">
          <label className="block text-xs font-bold text-[#0A352C]/80 mb-1.5">کد رهگیری نسخه</label>
          <input
            type="text"
            value={rxCode}
            onChange={(e) => setRxCode(e.target.value)}
            placeholder="مثال: ۴۸۲۹۱۰"
            className="w-full h-11 px-3.5 rounded-lg bg-[#F7FAF9] border border-[#0A352C]/20 text-sm font-bold tabular-nums focus:outline-none focus:border-[#0F6E5B]"
          />
        </div>

        <div className="md:col-span-3">
          <label className="block text-xs font-bold text-[#0A352C]/80 mb-1.5">کد ملی بیمار (اختیاری)</label>
          <input
            type="text"
            value={nationalId}
            onChange={(e) => setNationalId(e.target.value)}
            placeholder="۱۰ رقم کد ملی"
            className="w-full h-11 px-3.5 rounded-lg bg-[#F7FAF9] border border-[#0A352C]/20 text-sm tabular-nums focus:outline-none focus:border-[#0F6E5B]"
          />
        </div>

        <div className="md:col-span-3">
          <label className="block text-xs font-bold text-[#0A352C]/80 mb-1.5">اسکن یا عکس نسخه</label>
          <label className="h-11 px-3.5 rounded-lg bg-[#F7FAF9] border border-dashed border-[#0F6E5B]/60 flex items-center justify-between gap-2 cursor-pointer text-xs font-bold hover:bg-[#E6F3EF]/40">
            <span className="truncate">{fileName || "انتخاب تصویر نسخه"}</span>
            <span className="flex items-center gap-1.5 text-[#0F6E5B] shrink-0">
              <Camera className="w-4 h-4" />
              <Upload className="w-4 h-4" />
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setFileName(file.name);
              }}
            />
          </label>
        </div>

        <div className="md:col-span-3">
          <button
            type="submit"
            className="w-full h-11 rounded-lg bg-[#0F6E5B] text-white font-bold text-xs md:text-sm inline-flex items-center justify-center gap-2 hover:bg-[#0A352C] transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>ثبت و ارسال به داروساز</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export function PharmacistChatWidget({
  open,
  onToggle,
}: {
  open: boolean;
  onToggle: (next: boolean) => void;
}) {
  const [messages, setMessages] = useState([
    {
      from: "pharmacist",
      text: "سلام؛ دکتر فرهادی، داروساز مسئول فنی هستم. درباره نحوه مصرف مکمل‌ها، شرایط نگهداری یا ثبت نسخه سوالی دارید؟",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const sendReply = (userText: string) => {
    const clean = userText.trim();
    if (!clean) return;
    setMessages((prev) => [...prev, { from: "user", text: clean }]);
    setInput("");
    setTyping(true);

    window.setTimeout(() => {
      let answer =
        "برای راهنمایی دقیق‌تر درباره تداخل احتمالی یا زمان مصرف، نام دقیق محصول یا کد رهگیری نسخه را بنویسید. این راهنمایی جایگزین معاینه پزشک نیست.";
      if (clean.includes("نسخه")) {
        answer = "پس از ثبت کد رهگیری، بررسی اصالت و دوز نسخه توسط داروساز کمتر از ۱۰ دقیقه زمان می‌برد.";
      } else if (clean.includes("ارسال") || clean.includes("پیک")) {
        answer = "تحویل اکسپرس داروخانه در محدوده شهر زیر ۴۵ دقیقه با بسته‌بندی پلمب انجام می‌شود.";
      }
      setMessages((prev) => [...prev, { from: "pharmacist", text: answer }]);
      setTyping(false);
    }, 600);
  };

  return (
    <>
      {open ? (
        <div
          role="dialog"
          aria-label="گفت‌وگو با داروساز مسئول فنی"
          className="fixed bottom-20 sm:bottom-6 right-4 z-[9920] w-[calc(100vw-2rem)] max-w-sm rounded-xl bg-white border border-[#0A352C]/25 shadow-2xl overflow-hidden text-[#0A352C]"
        >
          <div className="bg-[#0A352C] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#E6F3EF] text-[#0A352C] font-black text-xs flex items-center justify-center">
                د.ف
              </div>
              <div>
                <p className="font-bold text-xs">{PHARMACY_CONFIG.brand.pharmacistName}</p>
                <p className="text-[11px] opacity-75">{PHARMACY_CONFIG.brand.pharmacistCode}</p>
              </div>
            </div>
            <button type="button" onClick={() => onToggle(false)} aria-label="بستن چت">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 h-64 overflow-y-auto space-y-3 text-xs bg-[#F7FAF9]">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-3 rounded-lg max-w-[88%] leading-relaxed ${
                  m.from === "pharmacist"
                    ? "bg-white border border-[#0A352C]/12 text-[#0A352C] ml-auto"
                    : "bg-[#0F6E5B] text-white mr-auto"
                }`}
              >
                {m.text}
              </div>
            ))}
            {typing ? <p className="text-[11px] opacity-60">در حال پاسخگویی...</p> : null}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendReply(input);
            }}
            className="p-3 border-t border-[#0A352C]/12 flex gap-2 bg-white"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="سوال دارویی خود را بنویسید..."
              className="flex-1 h-10 px-3 rounded-lg bg-[#F7FAF9] border border-[#0A352C]/15 text-xs focus:outline-none focus:border-[#0F6E5B]"
            />
            <button
              type="submit"
              aria-label="ارسال پیام"
              className="w-10 h-10 rounded-lg bg-[#0F6E5B] text-white flex items-center justify-center shrink-0 hover:bg-[#0A352C]"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => onToggle(!open)}
        aria-label="مشاوره آنلاین با داروساز"
        className="hidden sm:flex fixed bottom-5 right-5 z-[9900] px-4 py-3 rounded-lg bg-[#0A352C] text-white font-bold text-xs shadow-lg items-center gap-2 hover:bg-[#0F6E5B] transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-[#A7F3D0]" />
        <span>مشاوره داروساز</span>
      </button>
    </>
  );
}

export function PharmacyCartDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onClear,
}: {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onClear: () => void;
}) {
  const [slot, setSlot] = useState("ارسال اکسپرس (زیر ۴۵ دقیقه)");
  const [ordered, setOrdered] = useState(false);

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const threshold = PHARMACY_CONFIG.brand.freeDeliveryThreshold;
  const remaining = Math.max(0, threshold - subtotal);

  return (
    <Drawer
      open={open}
      onClose={() => {
        setOrdered(false);
        onClose();
      }}
      title="سبد سفارش داروخانه آرکا"
      className="bg-white text-[#0A352C]"
    >
      {ordered ? (
        <div className="py-10 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-[#0F6E5B] mx-auto" />
          <h4 className="text-xl font-black">سفارش شما ثبت و در صف تایید است</h4>
          <p className="text-xs opacity-75">بازه تحویل: {slot}</p>
          <div className="p-4 rounded-lg bg-[#F7FAF9] border border-[#0A352C]/12 text-right text-xs space-y-2">
            <div className="flex items-center gap-2 font-bold">
              <Truck className="w-4 h-4 text-[#0F6E5B]" />
              <span>کد پیگیری نسخه/سفارش: ARK-RX-{toFa(4092)}</span>
            </div>
            <p className="text-[#0A352C]/75">وضعیت: کنترل بارکد تی‌تک و بسته‌بندی بهداشتی</p>
          </div>
        </div>
      ) : items.length === 0 ? (
        <div className="py-16 text-center space-y-3">
          <p className="font-bold text-base">سبد سفارش شما خالی است</p>
          <p className="text-xs text-[#0A352C]/70">
            می‌توانید مکمل‌ها، محصولات پوستی یا اقلام نسخه‌ای تاییدشده را اضافه کنید.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="p-3.5 rounded-lg bg-[#E6F3EF] border border-[#0F6E5B]/25 text-xs font-bold text-[#0A352C]">
            {remaining === 0
              ? "ارسال رایگان اکسپرس برای این سفارش فعال شده است"
              : `با افزودن ${formatToman(remaining)} دیگر، ارسال اکسپرس رایگان می‌شود`}
          </div>

          <div className="divide-y divide-[#0A352C]/10 border border-[#0A352C]/12 rounded-lg overflow-hidden">
            {items.map((item) => (
              <div
                key={item.id}
                className="p-3.5 bg-white flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-bold text-xs truncate">{item.name}</p>
                  <p className="text-xs text-[#0F6E5B] font-bold tabular-nums mt-0.5">
                    {formatToman(item.price)}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.id, -1)}
                    className="w-7 h-7 rounded-md bg-[#F7FAF9] border border-[#0A352C]/20 font-bold"
                  >
                    -
                  </button>
                  <span className="text-xs font-bold tabular-nums">{toFa(item.qty)}</span>
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.id, 1)}
                    className="w-7 h-7 rounded-md bg-[#0F6E5B] text-white font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div>
            <p className="text-xs font-bold mb-2">انتخاب بازه ارسال بهداشتی</p>
            <div className="grid gap-2 text-xs">
              {["ارسال اکسپرس (زیر ۴۵ دقیقه)", "بازه عصر (۱۶:۰۰ تا ۱۹:۰۰)", "بازه شب (۱۹:۰۰ تا ۲۲:۳۰)"].map(
                (s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSlot(s)}
                    className={`p-3 rounded-lg border text-right font-bold ${
                      slot === s
                        ? "bg-[#0A352C] text-white border-[#0A352C]"
                        : "bg-[#F7FAF9] border-[#0A352C]/15"
                    }`}
                  >
                    {s}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-[#0A352C]/15 flex items-center justify-between font-black">
            <span className="text-sm">مبلغ قابل پرداخت</span>
            <span className="text-lg tabular-nums text-[#0F6E5B]">{formatToman(subtotal)}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              onClear();
              setOrdered(true);
            }}
            className="w-full py-3.5 rounded-lg bg-[#0F6E5B] text-white font-bold text-sm hover:bg-[#0A352C] transition-colors"
          >
            تکمیل و ثبت سفارش
          </button>
        </div>
      )}
    </Drawer>
  );
}
