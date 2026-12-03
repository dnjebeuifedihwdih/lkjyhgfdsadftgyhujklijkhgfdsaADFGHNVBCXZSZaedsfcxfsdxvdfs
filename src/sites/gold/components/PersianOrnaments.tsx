import React from "react";

export function TazhibCorner({
  className = "",
  color = "#C9A24B",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      fill="none"
    >
      <path d="M4,4 L76,4 M4,4 L4,76" stroke={color} strokeWidth="1.5" />
      <path d="M12,12 L52,12 M12,12 L12,52" stroke={color} strokeWidth="1" opacity="0.7" />
      <path
        d="M12,12 C28,12 36,20 36,36 C20,36 12,28 12,12 Z"
        stroke={color}
        strokeWidth="1.2"
        fill={`${color}22`}
      />
      <circle cx="24" cy="24" r="3" fill={color} />
    </svg>
  );
}

export function ToranjMedallion({
  className = "w-28 h-28",
  color = "#C9A24B",
  accent = "#2BA8A0",
}: {
  className?: string;
  color?: string;
  accent?: string;
}) {
  return (
    <svg viewBox="0 0 160 160" aria-hidden="true" className={className} fill="none">
      <circle cx="80" cy="80" r="70" stroke={color} strokeWidth="1" strokeDasharray="3 4" />
      <polygon
        points="80,10 100,60 150,80 100,100 80,150 60,100 10,80 60,60"
        stroke={color}
        strokeWidth="1.3"
        fill={`${color}14`}
      />
      <polygon
        points="80,26 95,65 134,80 95,95 80,134 65,95 26,80 65,65"
        stroke={color}
        strokeWidth="1"
        transform="rotate(22.5 80 80)"
      />
      <circle cx="80" cy="80" r="16" stroke={accent} strokeWidth="1.8" fill={`${accent}28`} />
      <circle cx="80" cy="80" r="5" fill={color} />
    </svg>
  );
}

export function EslimiDivider({
  color = "#C9A24B",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center justify-center gap-4 my-2 ${className}`} aria-hidden="true">
      <div className="h-px flex-1" style={{ background: `linear-gradient(to left, ${color}66, transparent)` }} />
      <svg viewBox="0 0 120 28" className="w-28 h-7 shrink-0" fill="none">
        <path
          d="M10,14 C25,4 40,24 60,14 C80,4 95,24 110,14"
          stroke={color}
          strokeWidth="1.4"
        />
        <circle cx="60" cy="14" r="5" fill={color} />
        <circle cx="34" cy="14" r="2.2" fill={color} opacity="0.7" />
        <circle cx="86" cy="14" r="2.2" fill={color} opacity="0.7" />
      </svg>
      <div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${color}66, transparent)` }} />
    </div>
  );
}

export function GirihBackdrop({ opacity = 0.07 }: { opacity?: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        opacity,
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%23C9A24B' stroke-width='0.9'%3E%3Cpolygon points='40,4 50,30 76,40 50,50 40,76 30,50 4,40 30,30'/%3E%3Ccircle cx='40' cy='40' r='8'/%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: "80px 80px",
      }}
    />
  );
}
