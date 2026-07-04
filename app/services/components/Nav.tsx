"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Magnetic from "@/components/Magnetic";
import CTALink from "@/components/CTALink";

const NAV_ITEMS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false); // desktop dropdown
  const [mobileOpen, setMobileOpen] = useState(false); // mobile overlay

  // Close both menus on route change
  useEffect(() => {
    setMenuOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile overlay is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed left-0 top-0 z-[100] w-full">
      <div className="flex items-center justify-between px-5 py-5 sm:px-8 sm:py-6 lg:px-16">
        {/* Logo — pure Grotesque, no typewriter, always visible via blend-difference */}
        <Magnetic strength={0.2}>
          <Link
            href="/"
            data-cursor="true"
            className="mix-blend-difference font-grotesque text-lg font-semibold tracking-tight text-white sm:text-xl"
          >
            Tale&amp;Co.
          </Link>
        </Magnetic>

        <div className="flex items-center gap-4 sm:gap-6">
          <CTALink href="/contact" className="hidden sm:inline-flex">
            Begin your tale
          </CTALink>

          {/* Desktop — hover-reveal dropdown */}
          <div
            className="relative hidden md:block"
            onMouseEnter={() => setMenuOpen(true)}
            onMouseLeave={() => setMenuOpen(false)}
          >
            <button
              type="button"
              data-cursor="true"
              className="mix-blend-difference flex items-center gap-2 px-2 py-2 font-grotesque text-xs uppercase tracking-[0.16em] text-white"
              aria-haspopup="true"
              aria-expanded={menuOpen}
            >
              Menu
              <span
                className={`inline-block h-[6px] w-[6px] rotate-45 border-b border-r border-current transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[2px] rotate-[225deg]" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                  className="absolute right-0 top-full mt-3 min-w-[240px] origin-top-right overflow-hidden rounded-2xl border border-ink/10 bg-paper py-3 shadow-[0_24px_70px_rgba(0,0,0,0.16)]"
                >
                  {NAV_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      data-cursor="true"
                      className={`flex items-center justify-between px-6 py-3.5 font-grotesque text-sm transition-colors hover:bg-ink/[0.04] ${
                        pathname === item.href ? "text-ink" : "text-ink/60 hover:text-ink"
                      }`}
                    >
                      {item.label}
                      {pathname === item.href && <span className="h-1.5 w-1.5 rounded-full bg-ink" />}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile — hamburger trigger */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="relative z-[110] flex h-9 w-9 flex-col items-center justify-center gap-[6px] md:hidden"
          >
            <span
              className={`mix-blend-difference h-px w-6 bg-white transition-transform duration-300 ${
                mobileOpen ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`mix-blend-difference h-px w-6 bg-white transition-transform duration-300 ${
                mobileOpen ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile — full-screen overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[105] flex flex-col justify-between bg-ink px-6 py-8 text-paper sm:px-10"
          >
            <nav className="mt-20 flex flex-col gap-2 sm:mt-24">
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.07, ease: [0.2, 0.8, 0.2, 1] }}
                  className="border-b border-paper/10 py-4"
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-grotesque text-[clamp(32px,10vw,52px)] font-medium leading-none tracking-tight"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col gap-4 pb-4"
            >
              <CTALink href="/contact" strength={0.15} className="w-fit">
                Begin your tale
              </CTALink>
              <a href="mailto:hello@taleandco.com" className="font-typewriter text-sm tracking-manuscript text-paper/60">
                hello@taleandco.com
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
