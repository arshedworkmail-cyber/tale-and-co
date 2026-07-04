"use client";

import { useEffect, useRef, useState } from "react";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Custom cursor using mix-blend-mode: difference with a pure white fill —
 * this makes it auto-invert (white on black sections, black on white
 * sections) anywhere on the site without needing per-section overrides.
 */
export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const pos = useRef({ x: 0, y: 0, rx: 0, ry: 0, hover: false });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
      const target = e.target as HTMLElement;
      const cursorEl = target.closest?.("[data-cursor]") as HTMLElement | null;
      const interactive = target.closest?.("a, button, [data-magnetic]") as HTMLElement | null;
      pos.current.hover = !!interactive;
      const l = cursorEl?.getAttribute("data-cursor") ?? "";
      setLabel(l && l !== "true" ? l : "");
    };

    const loop = () => {
      pos.current.rx = lerp(pos.current.rx, pos.current.x, 0.16);
      pos.current.ry = lerp(pos.current.ry, pos.current.y, 0.16);
      if (ringRef.current) {
        const s = pos.current.hover ? 1.9 : 1;
        ringRef.current.style.transform = `translate(${pos.current.rx}px, ${pos.current.ry}px) scale(${s})`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        className={[
          "pointer-events-none fixed left-0 top-0 z-[220] mix-blend-difference flex items-center justify-center rounded-full will-change-transform transition-[width,height,margin] duration-300",
          label
            ? "-ml-[37px] -mt-[37px] h-[74px] w-[74px] bg-white"
            : "-ml-[19px] -mt-[19px] h-[38px] w-[38px] border border-white bg-transparent",
        ].join(" ")}
      >
        {label && (
          <span className="scale-[0.6] text-[10px] font-semibold uppercase tracking-[0.14em] text-black">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[220] -ml-[2.5px] -mt-[2.5px] h-[5px] w-[5px] rounded-full bg-white mix-blend-difference will-change-transform"
      />
    </>
  );
}
