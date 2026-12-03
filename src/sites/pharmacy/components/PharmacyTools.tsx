import React, { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Clock, Plus, Scale } from "lucide-react";
import { formatNumberFa, toFa } from "../../../shared/utils/persian";

export function PharmacyMiniApps() {
  const [activeTool, setActiveTool] = useState<"reminder" | "bmi" | "interaction">("reminder");

  const [schedule, setSchedule] = useState([
    { id: "r1", period: "صبح · ۰۸:۰۰", title: "ویتامین D۳ (پس از صبحانه)", taken: true },
    { id: "r2", period: "ظهر · ۱۳:۳۰", title: "کپسول امگا ۳ (همراه ناهار)", taken: false },
    { id: "r3", period: "شب · ۲۲:۰۰", title: "منیزیم گلیسینات (پیش از خواب)", taken: false },
  ]);
  const [newMed, setNewMed] = useState("");
  const [newPeriod, setNewPeriod] = useState("عصر · ۱۷:۰۰");

  const [heightCm, setHeightCm] = useState(170);
  const [weightKg, setWeightKg] = useState(66);

  const bmiData = useMemo(() => {
    const h = heightCm / 100;
    const bmi = weightKg / (h * h);
    let label = "محدوده نرمال وزنی";
    let color = "#0F6E5B";
    if (bmi < 18.5) {
      label = "کمتر از محدوده متعادل";
      color = "#B45309";
    } else if (bmi >= 25 && bmi < 30) {
      label = "کمی بالاتر از محدوده متعادل";
      color = "#B45309";
    } else if (bmi >= 30) {
      label = "نیاز به ارزیابی تغذیه و پزشک";
      color = "#BE123C";
    }
    const gaugePercent = Math.max(5, Math.min(95, ((bmi - 14) / 24) * 100));
    return { bmi, label, color, gaugePercent };
  }, [heightCm, weightKg]);

  const pairs: Record<string, { pair: string; level: string; note: string }> = {
    "iron-calcium": {
      pair: "مکمل آهن + قرص کلسیم یا لبنیات",
      level: "کاهش جذب هم‌زمان",
      note: "کلسیم با آهن در مسیر جذب روده‌ای رقابت می‌کند. معمولاً فاصله دست‌کم ۲ ساعته میان این دو مکمل توصیه می‌شود.",
    },
    "vitc-iron": {
      pair: "مکمل آهن + ویتامین C",
      level: "اثر هم‌افزایی مثبت",
      note: "ویتامین C محیط را برای جذب بهتر آهن ملایم‌تر و کارآمدتر می‌کند.",
    },
    "zinc-copper": {
      pair: "مصرف طولانی‌مدت زینک با دوز بالا + مس",
      level: "نیاز به تعادل",
      note: "مصرف طولانی مقادیر بالای زینک ممکن است جذب مس را کاهش دهد؛ درباره مکمل ترکیبی با داروساز مشورت کنید.",
    },
  };
  const [selectedPair, setSelectedPair] = useState<string>("iron-calcium");

  return (
    <div className="rounded-xl bg-white border border-[#0A352C]/15 p-6 md:p-8 shadow-xs">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#0A352C]/10 pb-5 mb-7">
        <div>
          <p className="text-xs font-bold text-[#0F6E5B]">ابزارهای کلینیکی سلامت روزانه</p>
          <h3 className="text-xl md:text-3xl font-black text-[#0A352C] mt-1">
            میز دستیار سلامت و یادآور دارو
          </h3>
        </div>
        <div className="inline-flex border border-[#0A352C]/15 rounded-lg overflow-hidden bg-[#F7FAF9]">
          {[
            { id: "reminder", label: "جدول یادآور مصرف" },
            { id: "bmi", label: "شاخص BMI" },
            { id: "interaction", label: "تداخلات آموزشی" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTool(tab.id as "reminder" | "bmi" | "interaction")}
              className={`px-4 py-2.5 text-xs font-bold transition-colors ${
                activeTool === tab.id ? "bg-[#0A352C] text-white" : "text-[#0A352C]/75 hover:text-[#0A352C]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTool === "reminder" && (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 divide-y divide-[#0A352C]/10 border border-[#0A352C]/12 rounded-lg overflow-hidden">
            {schedule.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  setSchedule((prev) =>
                    prev.map((x) => (x.id === item.id ? { ...x, taken: !x.taken } : x))
                  )
                }
                className={`w-full p-4 flex items-center justify-between gap-4 text-right transition-colors ${
                  item.taken ? "bg-[#E6F3EF]/70 text-[#0A352C]" : "bg-white text-[#0A352C] hover:bg-[#F7FAF9]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#0F6E5B] shrink-0" />
                  <div>
                    <p className={`font-bold text-sm ${item.taken ? "line-through opacity-70" : ""}`}>
                      {item.title}
                    </p>
                    <p className="text-xs text-[#0A352C]/65">{item.period}</p>
                  </div>
                </div>
                <CheckCircle2
                  className={`w-5 h-5 shrink-0 ${item.taken ? "text-[#0F6E5B]" : "text-[#0A352C]/20"}`}
                />
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newMed.trim()) return;
              setSchedule((prev) => [
                ...prev,
                { id: String(Date.now()), period: newPeriod, title: newMed.trim(), taken: false },
              ]);
              setNewMed("");
            }}
            className="lg:col-span-5 p-5 rounded-lg bg-[#F7FAF9] border border-[#0A352C]/12 space-y-3"
          >
            <h4 className="font-bold text-sm">افزودن مورد جدید به برنامه امروز</h4>
            <input
              type="text"
              value={newMed}
              onChange={(e) => setNewMed(e.target.value)}
              placeholder="نام مکمل یا دارو..."
              className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#0A352C]/20 text-sm focus:outline-none focus:border-[#0F6E5B]"
            />
            <select
              value={newPeriod}
              onChange={(e) => setNewPeriod(e.target.value)}
              className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#0A352C]/20 text-sm focus:outline-none"
            >
              <option value="صبح · ۰۹:۰۰">صبح · ۰۹:۰۰</option>
              <option value="عصر · ۱۷:۰۰">عصر · ۱۷:۰۰</option>
              <option value="شب · ۲۲:۳۰">شب · ۲۲:۳۰</option>
            </select>
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#0F6E5B] text-white font-bold text-xs inline-flex items-center justify-center gap-2 hover:bg-[#0A352C] transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>ثبت در جدول روزانه</span>
            </button>
          </form>
        </div>
      )}

      {activeTool === "bmi" && (
        <div className="grid lg:grid-cols-12 gap-8 items-center bg-[#F7FAF9] border border-[#0A352C]/10 rounded-lg p-6">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span>قد (سانتی‌متر)</span>
                <span className="tabular-nums">{toFa(heightCm)} سانتی‌متر</span>
              </div>
              <input
                type="range"
                min={140}
                max={205}
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="w-full accent-[#0F6E5B]"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span>وزن (کیلوگرم)</span>
                <span className="tabular-nums">{toFa(weightKg)} کیلوگرم</span>
              </div>
              <input
                type="range"
                min={38}
                max={140}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full accent-[#0F6E5B]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 text-center space-y-3 bg-white border border-[#0A352C]/12 rounded-lg p-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0A352C]/70">
              <Scale className="w-4 h-4" />
              <span>شاخص توده بدنی تخمینی</span>
            </div>
            <div className="text-5xl font-black tabular-nums" style={{ color: bmiData.color }}>
              {formatNumberFa(bmiData.bmi, 1)}
            </div>
            <div className="h-2.5 rounded-full bg-[#E6F3EF] overflow-hidden">
              <div
                className="h-full transition-all duration-300"
                style={{ width: `${bmiData.gaugePercent}%`, backgroundColor: bmiData.color }}
              />
            </div>
            <p className="text-sm font-bold" style={{ color: bmiData.color }}>
              {bmiData.label}
            </p>
          </div>
        </div>
      )}

      {activeTool === "interaction" && (
        <div className="bg-[#F7FAF9] border border-[#0A352C]/10 rounded-lg p-6 space-y-5">
          <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              این بخش صرفاً یک نمونه آموزشی درباره زمان‌بندی مکمل‌هاست و جایگزین بررسی داروساز یا پزشک نیست.
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {Object.entries(pairs).map(([key, val]) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedPair(key)}
                className={`px-4 py-2 rounded-lg text-xs font-bold border ${
                  selectedPair === key
                    ? "bg-[#0F6E5B] text-white border-[#0F6E5B]"
                    : "bg-white border-[#0A352C]/15 text-[#0A352C]"
                }`}
              >
                {val.pair}
              </button>
            ))}
          </div>

          <div className="p-5 rounded-lg bg-white border border-[#0A352C]/15 space-y-2">
            <p className="text-xs font-bold text-[#0F6E5B]">{pairs[selectedPair].level}</p>
            <p className="text-sm leading-relaxed text-[#0A352C]/85">{pairs[selectedPair].note}</p>
          </div>
        </div>
      )}
    </div>
  );
}
