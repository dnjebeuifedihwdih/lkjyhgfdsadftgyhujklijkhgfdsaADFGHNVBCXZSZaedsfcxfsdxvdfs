import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import { toFa, useReducedMotionPref } from "../utils/persian";

export interface StorySlide {
  id: string;
  title: string;
  subtitle?: string;
  caption: string;
  badge?: string;
  durationSec?: number;
  image?: string;
  gradient: string;
  accentColor: string;
  ctaLabel?: string;
  onCtaClick?: () => void;
  visualType?: "photo" | "illustration" | "reel";
  metricLabel?: string;
  metricValue?: string;
}

export interface StoryHighlight {
  id: string;
  title: string;
  ringColor: string;
  coverImage?: string;
  coverText: string;
  slides: StorySlide[];
}

export function StoriesRail({
  highlights,
  heading,
  subheading,
  theme = "dark",
  onAction,
}: {
  highlights: StoryHighlight[];
  heading: string;
  subheading?: string;
  theme?: "light" | "dark";
  onAction?: (slide: StorySlide) => void;
}) {
  const [activeHighlightIdx, setActiveHighlightIdx] = useState<number | null>(null);
  const [seenIds, setSeenIds] = useState<Record<string, boolean>>({});

  const openHighlight = (idx: number) => {
    setActiveHighlightIdx(idx);
    const id = highlights[idx]?.id;
    if (id) setSeenIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
        <div>
          <h3 className={`text-lg md:text-xl font-bold ${theme === "dark" ? "text-white" : "text-inherit"}`}>
            {heading}
          </h3>
          {subheading ? (
            <p className={`text-xs md:text-sm mt-1 ${theme === "dark" ? "text-zinc-400" : "opacity-75"}`}>
              {subheading}
            </p>
          ) : null}
        </div>
        <span className={`text-xs ${theme === "dark" ? "text-zinc-400" : "opacity-70"}`}>
          {toFa(highlights.length)} استوری تعاملی · لمس برای پخش
        </span>
      </div>

      <div className="flex items-start gap-4 md:gap-6 overflow-x-auto no-scrollbar pb-2">
        {highlights.map((item, idx) => {
          const isSeen = seenIds[item.id];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => openHighlight(idx)}
              data-cursor="play"
              className="group flex flex-col items-center gap-2.5 shrink-0 min-w-[78px] focus-visible:outline-none"
            >
              <div
                className="relative w-[76px] h-[76px] md:w-[86px] md:h-[86px] rounded-full p-[3px] transition-transform duration-200 group-hover:scale-105 group-active:scale-95"
                style={{
                  background: isSeen
                    ? "rgba(161, 161, 170, 0.35)"
                    : `conic-gradient(from 40deg, ${item.ringColor}, #ffffff44, ${item.ringColor})`,
                }}
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-zinc-900 border-2 border-black/30 flex items-center justify-center relative">
                  {item.coverImage ? (
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center text-center px-2 font-bold text-xs leading-tight text-white"
                      style={{
                        background: `linear-gradient(135deg, ${item.ringColor}dd, #111827)`,
                      }}
                    >
                      {item.coverText}
                    </div>
                  )}
                </div>
              </div>
              <span
                className={`text-xs font-medium max-w-[88px] truncate text-center ${
                  theme === "dark" ? "text-zinc-200" : "text-inherit"
                }`}
              >
                {item.title}
              </span>
            </button>
          );
        })}
      </div>

      {activeHighlightIdx !== null && (
        <StoryViewerModal
          highlights={highlights}
          initialIndex={activeHighlightIdx}
          onClose={() => setActiveHighlightIdx(null)}
          onSeen={(id) => setSeenIds((prev) => ({ ...prev, [id]: true }))}
          onAction={onAction}
        />
      )}
    </div>
  );
}

function StoryViewerModal({
  highlights,
  initialIndex,
  onClose,
  onSeen,
  onAction,
}: {
  highlights: StoryHighlight[];
  initialIndex: number;
  onClose: () => void;
  onSeen: (id: string) => void;
  onAction?: (slide: StorySlide) => void;
}) {
  const reduced = useReducedMotionPref();
  const [hIdx, setHIdx] = useState(initialIndex);
  const [sIdx, setSIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartY = useRef<number | null>(null);

  const currentHighlight = highlights[hIdx];
  const currentSlide = currentHighlight?.slides[sIdx];
  const durationMs = ((currentSlide?.durationSec ?? 5) * 1000);

  const goNext = useCallback(() => {
    if (!currentHighlight) return;
    if (sIdx < currentHighlight.slides.length - 1) {
      setSIdx((v) => v + 1);
      setProgress(0);
    } else if (hIdx < highlights.length - 1) {
      const nextIdx = hIdx + 1;
      setHIdx(nextIdx);
      setSIdx(0);
      setProgress(0);
      if (highlights[nextIdx]) onSeen(highlights[nextIdx].id);
    } else {
      onClose();
    }
  }, [currentHighlight, hIdx, highlights, onClose, onSeen, sIdx]);

  const goPrev = useCallback(() => {
    if (sIdx > 0) {
      setSIdx((v) => v - 1);
      setProgress(0);
    } else if (hIdx > 0) {
      const prevIdx = hIdx - 1;
      const prevLen = highlights[prevIdx]?.slides.length ?? 1;
      setHIdx(prevIdx);
      setSIdx(Math.max(0, prevLen - 1));
      setProgress(0);
    }
  }, [hIdx, highlights, sIdx]);

  useEffect(() => {
    if (paused || reduced) return;
    const stepMs = 50;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + (stepMs / durationMs) * 100;
        if (next >= 100) {
          return 100;
        }
        return next;
      });
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [durationMs, paused, reduced, hIdx, sIdx]);

  useEffect(() => {
    if (progress >= 100 && !reduced) {
      goNext();
    }
  }, [progress, goNext, reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goNext();
      if (e.key === "ArrowRight") goPrev();
      if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, onClose]);

  if (!currentHighlight || !currentSlide) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentHighlight.title}
      className="fixed inset-0 z-[9995] bg-black/92 flex items-center justify-center p-0 sm:p-4"
      onTouchStart={(e) => {
        touchStartY.current = e.touches[0]?.clientY ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartY.current === null) return;
        const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
        if (endY - touchStartY.current > 90) {
          onClose();
        }
        touchStartY.current = null;
      }}
    >
      <div
        className="relative w-full h-full sm:h-[88vh] sm:max-w-[430px] sm:rounded-[28px] overflow-hidden shadow-2xl flex flex-col justify-between select-none"
        style={{ background: currentSlide.gradient }}
        onMouseDown={() => setPaused(true)}
        onMouseUp={() => setPaused(false)}
        onMouseLeave={() => setPaused(false)}
      >
        {currentSlide.image ? (
          <img
            src={currentSlide.image}
            alt={currentSlide.title}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
        ) : null}

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/75 pointer-events-none" />

        {/* Top Progress Bars + Header */}
        <div className="relative z-20 p-4 pt-5 space-y-3">
          <div className="flex items-center gap-1.5" dir="rtl">
            {currentHighlight.slides.map((sl, i) => {
              const fill = i < sIdx ? 100 : i === sIdx ? progress : 0;
              return (
                <div key={sl.id} className="h-1 flex-1 rounded-full bg-white/25 overflow-hidden">
                  <div
                    className="h-full bg-white transition-[width] duration-75 ease-linear"
                    style={{ width: `${fill}%` }}
                  />
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="w-9 h-9 rounded-full shrink-0 border border-white/40 flex items-center justify-center text-xs font-bold text-white"
                style={{ backgroundColor: currentHighlight.ringColor }}
              >
                {currentHighlight.title.slice(0, 2)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">{currentHighlight.title}</p>
                {currentSlide.subtitle ? (
                  <p className="text-[11px] text-white/75 truncate">{currentSlide.subtitle}</p>
                ) : null}
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-label={paused ? "ادامه پخش" : "توقف موقت"}
                onClick={(e) => {
                  e.stopPropagation();
                  setPaused((p) => !p);
                }}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
              >
                {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
              <button
                type="button"
                aria-label="بستن استوری"
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Tap zones */}
        <div className="relative z-10 flex-1 grid grid-cols-2">
          <button
            type="button"
            aria-label="اسلاید قبلی"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="h-full w-full focus:outline-none"
          />
          <button
            type="button"
            aria-label="اسلاید بعدی"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="h-full w-full focus:outline-none"
          />
        </div>

        {/* Desktop Arrow buttons */}
        <button
          type="button"
          aria-label="اسلاید قبلی"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 text-white items-center justify-center"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label="اسلاید بعدی"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/45 hover:bg-black/70 text-white items-center justify-center"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Bottom Caption + CTA */}
        <div className="relative z-20 p-5 pb-7 space-y-4">
          {currentSlide.metricValue ? (
            <div className="inline-flex items-baseline gap-2 border-b border-white/25 pb-2">
              <span className="text-2xl font-black text-white tabular-nums">{currentSlide.metricValue}</span>
              {currentSlide.metricLabel ? (
                <span className="text-xs text-white/75">{currentSlide.metricLabel}</span>
              ) : null}
            </div>
          ) : null}
          <div>
            <h4 className="text-xl font-black text-white leading-snug">{currentSlide.title}</h4>
            <p className="text-sm text-white/85 mt-2 leading-relaxed">{currentSlide.caption}</p>
          </div>
          {currentSlide.ctaLabel ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (currentSlide.onCtaClick) currentSlide.onCtaClick();
                if (onAction) onAction(currentSlide);
                onClose();
              }}
              className="w-full py-3.5 px-5 rounded-xl font-bold text-sm text-zinc-950 transition-transform active:scale-95"
              style={{ backgroundColor: currentSlide.accentColor }}
            >
              {currentSlide.ctaLabel}
            </button>
          ) : null}
          <p className="text-[11px] text-white/55 text-center">
            نگه‌داشتن برای توقف · کشیدن به پایین برای بستن
          </p>
        </div>
      </div>
    </div>
  );
}
