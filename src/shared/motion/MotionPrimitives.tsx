import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotionPref } from "../utils/persian";

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduced = useReducedMotionPref();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SplitText({
  text,
  className = "",
  as: Tag = "h2",
  stagger = 0.045,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  stagger?: number;
}) {
  const reduced = useReducedMotionPref();
  const words = text.split(" ");

  if (reduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-top ml-[0.26em]">
          <motion.span
            className="inline-block"
            initial={{ y: "105%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.65,
              delay: idx * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function KineticText({
  text,
  className = "",
  as: Tag = "h1",
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "p";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotionPref();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const xShift = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const weightScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1.03, 0.99]);

  if (reduced) {
    return (
      <div ref={ref}>
        <Tag className={className}>{text}</Tag>
      </div>
    );
  }

  return (
    <div ref={ref} className="overflow-visible">
      <motion.div style={{ x: xShift, scale: weightScale }}>
        <Tag className={className}>{text}</Tag>
      </motion.div>
    </div>
  );
}

export function Magnetic({
  children,
  className = "",
  strength = 0.25,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotionPref();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      setOffset({ x: dx * strength, y: dy * strength });
    };

    const onLeave = () => setOffset({ x: 0, y: 0 });

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced, strength]);

  return (
    <div
      ref={ref}
      className={`inline-block transition-transform duration-200 ease-out ${className}`}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
    >
      {children}
    </div>
  );
}

export function Marquee({
  items,
  className = "",
  itemClassName = "",
  separator = "✦",
}: {
  items: string[];
  className?: string;
  itemClassName?: string;
  separator?: string;
}) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div className={`overflow-hidden whitespace-nowrap select-none ${className}`} dir="ltr">
      <div className="animate-marquee-rtl items-center gap-6">
        {repeated.map((item, idx) => (
          <span key={idx} className={`inline-flex items-center gap-6 ${itemClassName}`} dir="rtl">
            <span>{item}</span>
            <span aria-hidden="true" className="opacity-50">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
