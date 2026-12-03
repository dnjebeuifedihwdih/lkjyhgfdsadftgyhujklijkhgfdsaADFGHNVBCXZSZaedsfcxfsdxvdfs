import { useEffect, useState } from "react";
import { useReducedMotionPref } from "../utils/persian";

export type CursorMode = "default" | "view" | "drag" | "play" | "add" | "enter";

const MODE_LABELS: Record<CursorMode, string> = {
  default: "",
  view: "مشاهده",
  drag: "بکشید",
  play: "پخش",
  add: "افزودن",
  enter: "ورود",
};

export function CustomCursor({ accentColor = "#E8546B" }: { accentColor?: string }) {
  const reduced = useReducedMotionPref();
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [customLabel, setCustomLabel] = useState("");
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    setIsTouch(coarse);
    if (coarse || reduced) return;

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]") as HTMLElement | null;
      if (target) {
        const attr = target.getAttribute("data-cursor") as CursorMode | null;
        const label = target.getAttribute("data-cursor-label") ?? "";
        setMode(attr && attr in MODE_LABELS ? attr : "view");
        setCustomLabel(label);
      } else {
        setMode("default");
        setCustomLabel("");
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [reduced]);

  if (isTouch || reduced || !visible) return null;

  const activeText = customLabel || MODE_LABELS[mode];
  const isExpanded = Boolean(activeText);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9990] mix-blend-normal transition-transform duration-150 ease-out"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
      }}
    >
      <div
        className="flex items-center justify-center rounded-full font-medium text-xs transition-all duration-200 shadow-lg"
        style={{
          width: isExpanded ? "78px" : "14px",
          height: isExpanded ? "78px" : "14px",
          backgroundColor: isExpanded ? accentColor : "rgba(255,255,255,0.9)",
          color: isExpanded ? "#09090b" : "transparent",
          border: isExpanded ? "2px solid rgba(255,255,255,0.35)" : "1.5px solid rgba(0,0,0,0.45)",
          transform: isExpanded ? "scale(1)" : "scale(1)",
        }}
      >
        {isExpanded ? <span className="whitespace-nowrap px-2 text-[11px] font-bold">{activeText}</span> : null}
      </div>
    </div>
  );
}
