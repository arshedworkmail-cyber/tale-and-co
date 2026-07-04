"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

const curtain = {
  initial: { scaleY: 1 },
  animate: { scaleY: 0, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.05 } },
  exit: { scaleY: 1, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } },
};

const mark = {
  initial: { opacity: 0 },
  animate: { opacity: [0, 1, 1, 0], transition: { duration: 0.9, times: [0, 0.3, 0.6, 1], delay: 0.05 } },
  exit: { opacity: [0, 1, 1, 0], transition: { duration: 0.6, times: [0, 0.35, 0.7, 1] } },
};

const content = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4, delay: 0.55 } },
  exit: { opacity: 1 },
};

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
      <motion.div key={pathname} initial="initial" animate="animate" exit="exit">
        {/* Fixed + full-bleed so it covers nav and footer too, regardless of DOM nesting */}
        <motion.div
          className="pointer-events-none fixed inset-0 z-[200] bg-ink"
          style={{ transformOrigin: "bottom" }}
          variants={curtain}
        />
        <motion.div className="pointer-events-none fixed inset-0 z-[201] flex items-center justify-center">
          <motion.span variants={mark} className="font-grotesque text-xs uppercase tracking-[0.35em] text-paper">
            Tale&amp;Co.
          </motion.span>
        </motion.div>
        <motion.div variants={content}>{children}</motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
