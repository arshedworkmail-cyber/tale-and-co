"use client";

import { useEffect, useRef } from "react";
import Typewriter from "@/components/Typewriter";
import CTALink from "@/components/CTALink";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** Monochrome, cursor-reactive fluid field — the hero's only "loud" visual */
function HeroField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0;
    const pointer = { x: 0.5, y: 0.4, tx: 0.5, ty: 0.4 };

    const blobs = [
      { fx: 0.28, fy: 0.32, r: 0.55, a: 0.08, sx: 0.11, sy: 0.08, ph: 0 },
      { fx: 0.72, fy: 0.62, r: 0.5, a: 0.14, sx: 0.09, sy: 0.13, ph: 1.7 },
      { fx: 0.55, fy: 0.2, r: 0.42, a: 0.06, sx: 0.14, sy: 0.1, ph: 3.1 },
      { fx: 0.2, fy: 0.78, r: 0.46, a: 0.1, sx: 0.08, sy: 0.11, ph: 4.4 },
    ];

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const paint = (t: number) => {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, w, h);
      pointer.x = lerp(pointer.x, pointer.tx, 0.045);
      pointer.y = lerp(pointer.y, pointer.ty, 0.045);
      ctx.globalCompositeOperation = "lighter";
      const time = t * 0.00018;
      blobs.forEach((b, i) => {
        let cx = (b.fx + Math.cos(time * b.sx * 6 + b.ph) * 0.06) * w;
        let cy = (b.fy + Math.sin(time * b.sy * 6 + b.ph) * 0.06) * h;
        if (i === 0) {
          cx = lerp(cx, pointer.x * w, 0.5);
          cy = lerp(cy, pointer.y * h, 0.5);
        }
        const rad = b.r * Math.min(w, h);
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, `rgba(255,255,255,${b.a})`);
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    if (reduced) {
      paint(0);
    } else {
      const loop = (t: number) => {
        paint(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX / window.innerWidth;
      pointer.ty = clamp(e.clientY / window.innerHeight, 0, 1);
    };
    if (!reduced) window.addEventListener("pointermove", onMove);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

export default function Hero() {
  return (
    <header className="invert-selection relative flex min-h-[100svh] items-end overflow-hidden bg-ink px-5 pb-14 text-paper sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
      <HeroField />
      <div className="relative z-[2] w-full max-w-[1400px]">
        <span className="mb-5 block text-[11px] uppercase tracking-[0.28em] text-paper/70 sm:mb-6 sm:text-xs">
          A branding &amp; social studio — Dubai
        </span>
        <Typewriter
          as="h1"
          by="char"
          caret
          text="Your brand. A tale well told."
          className="block font-typewriter text-[clamp(26px,8vw,84px)] leading-manuscript-tight tracking-manuscript-tight"
        />
        <p className="mt-6 max-w-[38ch] font-grotesque text-sm text-paper/70 sm:mt-7 sm:max-w-[42ch] sm:text-lg">
          A branding and social media studio for houses built to last.
        </p>
        <CTALink href="/contact" strength={0.25} className="mt-8 sm:mt-10">
          Begin your tale
        </CTALink>
      </div>
    </header>
  );
}
