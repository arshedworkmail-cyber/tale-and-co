"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ParallaxImage({
  src,
  alt,
  strength = 60,
  caption,
  className = "",
}: {
  src?: string;
  alt: string;
  strength?: number;
  caption?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength]);

  return (
    <div ref={ref} className={`relative aspect-[16/10] overflow-hidden border border-paper/15 ${className}`}>
      <motion.div style={{ y }} className="absolute inset-[-12%]">
        {src ? (
          // Swap for next/image once real photography is available
          <img src={src} alt={alt} className="h-full w-full object-cover" />
        ) : (
          <div
            aria-hidden
            className="h-full w-full"
            style={{ backgroundImage: "repeating-linear-gradient(115deg, #000 0px, #000 2px, #fff 2px 7px)" }}
          />
        )}
      </motion.div>
      {caption && (
        <span className="absolute bottom-4 left-4 bg-paper px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-ink">
          {caption}
        </span>
      )}
    </div>
  );
}
