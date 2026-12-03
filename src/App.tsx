import React, { Suspense, lazy } from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import { LenisProvider } from "./shared/motion/LenisProvider";
import { useRouteTransition } from "./shared/components/UiPrimitives";
import ArkaHub from "./hub/ArkaHub";

const BeautySite = lazy(() => import("./sites/beauty/BeautySite"));
const GoldSite = lazy(() => import("./sites/gold/GoldSite"));
const PharmacySite = lazy(() => import("./sites/pharmacy/PharmacySite"));
const DigitalSite = lazy(() => import("./sites/digital/DigitalSite"));
const CafeSite = lazy(() => import("./sites/cafe/CafeSite"));
const CosmeticsSite = lazy(() => import("./sites/cosmetics/CosmeticsSite"));
const LiquidSite = lazy(() => import("./sites/liquid/LiquidSite"));

function RouteFallback() {
  return (
    <div className="min-h-screen bg-[#070709] text-white flex flex-col items-center justify-center gap-3">
      <div className="w-10 h-10 rounded-full border-2 border-white/25 border-t-white animate-spin" />
      <p className="text-xs text-zinc-400">در حال آماده‌سازی تجربه آرکا...</p>
    </div>
  );
}

function NotFoundPage() {
  const go = useRouteTransition();
  return (
    <div className="min-h-screen bg-[#070709] text-[#FAFAFA] flex flex-col items-center justify-center p-6 text-center space-y-6">
      <p className="font-beauty-display text-8xl sm:text-9xl text-zinc-700">۴۰۴</p>
      <h1 className="text-2xl sm:text-3xl font-black">این صفحه در مجموعه آرکا پیدا نشد</h1>
      <p className="text-sm text-zinc-400 max-w-md">
        می‌توانید به نمایشگاه مرکزی آرکا بازگردید و یکی از هفت دنیای سالن زیبایی، طلا و جواهر، داروخانه، دیجیتال، کافه رُستری، لوازم آرایشی یا شیشه مایع را انتخاب کنید.
      </p>
      <button
        type="button"
        onClick={() => go("/")}
        className="px-7 py-3.5 rounded-full bg-white text-black font-bold text-sm"
      >
        بازگشت به آرکا
      </button>
    </div>
  );
}

export function App() {
  return (
    <HashRouter>
      <LenisProvider>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<ArkaHub />} />
            <Route path="/beauty" element={<BeautySite />} />
            <Route path="/beauty/:page" element={<BeautySite />} />
            <Route path="/gold" element={<GoldSite />} />
            <Route path="/gold/:page" element={<GoldSite />} />
            <Route path="/pharmacy" element={<PharmacySite />} />
            <Route path="/pharmacy/:page" element={<PharmacySite />} />
            <Route path="/digital" element={<DigitalSite />} />
            <Route path="/digital/:page" element={<DigitalSite />} />
            <Route path="/cafe" element={<CafeSite />} />
            <Route path="/cafe/:page" element={<CafeSite />} />
            <Route path="/cosmetics" element={<CosmeticsSite />} />
            <Route path="/cosmetics/:page" element={<CosmeticsSite />} />
            <Route path="/liquid" element={<LiquidSite />} />
            <Route path="/liquid/:page" element={<LiquidSite />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </LenisProvider>
    </HashRouter>
  );
}

export default App;
