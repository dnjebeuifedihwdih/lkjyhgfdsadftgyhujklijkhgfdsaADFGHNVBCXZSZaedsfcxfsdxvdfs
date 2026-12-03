import React, { useEffect, useState } from "react";
import { ChevronDown, Home, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackTitle,
  fallbackBg = "linear-gradient(135deg, #27272a, #09090b)",
  fallbackIcon,
}: {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackBg?: string;
  fallbackIcon?: React.ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center text-center p-4 select-none ${className}`}
        style={{ background: fallbackBg }}
      >
        {fallbackIcon ? <div className="mb-2 opacity-80">{fallbackIcon}</div> : null}
        <span className="text-xs font-semibold opacity-80 leading-relaxed max-w-[18ch]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-zinc-800/30"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

export function Accordion({
  items,
  borderClass = "border-current/15",
  itemBgClass = "bg-transparent",
}: {
  items: AccordionItem[];
  borderClass?: string;
  itemBgClass?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className={`border ${borderClass} ${itemBgClass} rounded-2xl overflow-hidden`}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full flex items-center justify-between gap-4 p-5 text-right font-bold text-sm md:text-base transition-colors"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen ? (
              <div className="px-5 pb-5 text-sm opacity-80 leading-relaxed border-t border-current/10 pt-3">
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

export function Drawer({
  open,
  onClose,
  title,
  children,
  className = "bg-zinc-950 text-white",
  side = "left",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
  side?: "left" | "right";
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9980] flex">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-[2px]"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`relative z-10 w-full max-w-md h-full overflow-y-auto shadow-2xl flex flex-col ${
          side === "left" ? "mr-auto" : "ml-auto"
        } ${className}`}
      >
        <div className="flex items-center justify-between gap-4 p-5 border-b border-current/15 sticky top-0 bg-inherit z-10">
          <h3 className="text-lg font-bold">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-10 h-10 rounded-full border border-current/20 flex items-center justify-center hover:opacity-75"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 flex-1">{children}</div>
      </aside>
    </div>
  );
}

export function Lightbox({
  open,
  onClose,
  title,
  caption,
  image,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  caption?: string;
  image?: string;
  children?: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[9990] bg-black/92 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-zinc-950 border border-white/15 rounded-3xl overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن نمایش بزرگ"
          className="absolute top-4 left-4 z-20 w-10 h-10 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="aspect-[16/10] w-full bg-zinc-900 overflow-hidden flex items-center justify-center">
          {image ? (
            <img
              src={image}
              alt={title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            children
          )}
        </div>
        <div className="p-6">
          <h4 className="text-lg font-bold">{title}</h4>
          {caption ? <p className="text-sm text-zinc-400 mt-1">{caption}</p> : null}
        </div>
      </div>
    </div>
  );
}

export function useRouteTransition() {
  const navigate = useNavigate();

  return (to: string) => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (typeof doc.startViewTransition === "function") {
      doc.startViewTransition(() => {
        navigate(to);
      });
    } else {
      navigate(to);
    }
  };
}

export function BackToArkaPill({
  className = "bg-black/75 text-white border-white/20",
}: {
  className?: string;
}) {
  const go = useRouteTransition();
  return (
    <button
      type="button"
      onClick={() => go("/")}
      className={`fixed bottom-4 left-4 z-[9900] hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-bold shadow-lg backdrop-blur-md transition-transform hover:scale-105 whitespace-nowrap ${className}`}
    >
      <Home className="w-3.5 h-3.5" />
      <span>بازگشت به آرکا</span>
    </button>
  );
}

export function RouteMeta({
  title,
  description,
  schemaType,
  schemaData,
}: {
  title: string;
  description: string;
  schemaType:
    | "WebSite"
    | "BeautySalon"
    | "JewelryStore"
    | "Pharmacy"
    | "Store"
    | "CafeOrCoffeeShop"
    | "LocalBusiness";
  schemaData?: Record<string, unknown>;
}) {
  useEffect(() => {
    document.title = title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", description);

    const scriptId = "arka-json-ld";
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = scriptId;
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": schemaType,
      name: title,
      description,
      ...schemaData,
    });
  }, [title, description, schemaType, schemaData]);

  return null;
}
