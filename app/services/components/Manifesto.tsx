"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-scrubbed narrative reveal: words sit dim and low-opacity until the
 * scroll position brings them to the "read line", then they resolve to full
 * ink black. Driven by GSAP ScrollTrigger (not Framer Motion) because a
 * fine-grained per-word scrub tied exactly to scroll position is GSAP's job;
 * Framer Motion handles page transitions, stagger-in, magnetic hover and
 * parallax elsewhere in this system.
 */
export default function Manifesto({
  text,
  compact = false,
}: {
  text: string;
  compact?: boolean;
}) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = containerRef.current;
    if (!el) return;
    const spans = el.querySelectorAll<HTMLElement>(".m-word");

    if (reduced) {
      gsap.set(spans, { color: "#000000", opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spans,
        { color: "#bdbdbd", opacity: 0.3 },
        {
          color: "#000000",
          opacity: 1,
          ease: "none",
          stagger: 0.5,
          scrollTrigger: {
            trigger: el,
            start: "top 75%",
            end: "bottom 60%",
            scrub: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <p
      ref={containerRef}
      className={
        compact
          ? "max-w-[20ch] font-typewriter text-[clamp(18px,2.6vw,28px)] leading-manuscript tracking-manuscript"
          : "max-w-[16em] font-typewriter text-[clamp(22px,3.4vw,42px)] leading-manuscript tracking-manuscript"
      }
    >
      {words.map((w, i) => (
        <span key={i} className="m-word">
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
