import { useEffect, useState } from "react";

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toFa(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function formatToman(amount: number): string {
  const rounded = Math.round(amount);
  const withCommas = rounded.toLocaleString("en-US").replace(/,/g, "٬");
  return `${toFa(withCommas)} تومان`;
}

export function formatNumberFa(num: number, decimals = 0): string {
  const fixed = decimals > 0 ? num.toFixed(decimals) : Math.round(num).toString();
  const parts = fixed.split(".");
  parts[0] = Number(parts[0]).toLocaleString("en-US").replace(/,/g, "٬");
  const joined = parts.length > 1 ? `${parts[0]}٫${parts[1]}` : parts[0];
  return toFa(joined);
}

export function useReducedMotionPref(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
