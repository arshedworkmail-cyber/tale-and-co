"use client";

import { useEffect, useRef, useState } from "react";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const SERVICES = [
  { title: "Brand Architecture", tag: "Strategy", pattern: "blueprint", copy: "The blueprint beneath the name: positioning and narrative logic built to outlast any single campaign." },
  { title: "Digital Identity", tag: "Design", pattern: "grid", copy: "Interfaces, motion and typographic systems, designed with the restraint of a well-tailored suit." },
  { title: "Premium Social Media", tag: "Presence", pattern: "halftone", copy: "A considered cadence of image and word that keeps a brand desired, not merely seen." },
];

const PATTERNS: Record<string, React.CSSProperties> = {
  blueprint: { backgroundImage: "repeating-linear-gradient(45deg, #000 0px, #000 2px, #fff 2px 10px)" },
  grid: {
    backgroundImage:
      "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
    backgroundSize: "14px 14px",
    backgroundColor: "#fff",
  },
  halftone: {
    backgroundImage: "radial-gradient(#000 35%, transparent 36%)",
    backgroundSize: "10px 10px",
    backgroundColor: "#fff",
  },
};

export default function ServicesList() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [touch, setTouch] = useState(false);
  const target = useRef({ x: 0, y: 0, cx: 0, cy: 0 });

  useEffect(() => {
    setTouch(!window.matchMedia("(pointer: fine)").matches);
  }, []);

  useEffect(() => {
    if (touch) return;
    let raf = 0;
    const loop = () => {
      target.current.cx = lerp(target.current.cx, target.current.x, 0.12);
      target.current.cy = lerp(target.current.cy, target.current.y, 0.12);
      if (panelRef.current) {
        panelRef.current.style.transform = `translate(${target.current.cx}px, ${target.current.cy}px)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [touch]);

  const onMove = (e: React.MouseEvent) => {
    if (touch || !sectionRef.current) return;
    const r = sectionRef.current.getBoundingClientRect();
    target.current.x = e.clientX - r.left - 140;
    target.current.y = e.clientY - r.top - 95;
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMove}
      className="invert-selection relative overflow-hidden bg-ink px-5 py-[clamp(50px,9vh,90px)] text-paper sm:px-10 lg:px-16"
    >
      <ul className="mx-auto max-w-[1400px] border-t border-paper/15">
        {SERVICES.map((s, i) => (
          <li
            key={s.title}
            className={`border-b border-paper/15 py-7 transition-opacity duration-500 sm:py-10 ${
              active !== null && active !== i ? "opacity-35" : "opacity-100"
            }`}
            data-cursor={touch ? "true" : "View"}
            onMouseEnter={() => !touch && setActive(i)}
            onMouseLeave={() => !touch && setActive(null)}
            onClick={() => touch && setActive(active === i ? null : i)}
          >
            <div className="grid grid-cols-[1.75rem_1fr] items-baseline gap-3 sm:grid-cols-[2.5rem_1fr_auto] sm:gap-8">
              <span className="font-typewriter text-base tracking-manuscript text-paper/50 sm:text-lg">
                {["I", "II", "III"][i]}
              </span>
              <span
                className={`text-[clamp(21px,6vw,56px)] font-medium tracking-tight transition-transform duration-500 ${
                  active === i ? "translate-x-2 sm:translate-x-3" : ""
                }`}
              >
                {s.title}
              </span>
              <span className="col-span-2 hidden text-xs uppercase tracking-[0.2em] text-paper/40 sm:col-span-1 sm:block">
                {s.tag}
              </span>
            </div>
            <p
              className={`ml-[1.75rem] max-w-[44ch] overflow-hidden text-sm leading-relaxed text-paper/60 transition-all duration-500 sm:ml-[2.5rem] ${
                active === i ? "mt-4 max-h-40 opacity-100 sm:mt-5" : "mt-0 max-h-0 opacity-0"
              }`}
            >
              {s.copy}
            </p>
          </li>
        ))}
      </ul>

      {!touch && (
        <div
          ref={panelRef}
          className={`pointer-events-none absolute left-0 top-0 z-10 hidden h-[190px] w-[280px] overflow-hidden transition-opacity duration-300 lg:block ${
            active !== null ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="h-full w-full" style={active !== null ? PATTERNS[SERVICES[active].pattern] : undefined} />
        </div>
      )}
    </section>
  );
}
