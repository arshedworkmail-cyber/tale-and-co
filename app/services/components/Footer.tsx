import Link from "next/link";
import Magnetic from "@/components/Magnetic";

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="invert-selection flex flex-col items-center gap-6 border-t border-paper/15 bg-ink px-5 py-[clamp(60px,10vh,110px)] text-center text-paper sm:px-10 lg:px-16">
      <span className="text-[clamp(38px,10vw,120px)] font-semibold leading-none tracking-display">
        Tale&amp;Co.
      </span>
      <span className="font-typewriter text-[clamp(15px,2vw,20px)] leading-manuscript tracking-manuscript text-paper/80">
        Your brand. A tale well told.
      </span>

      <div className="flex flex-wrap justify-center gap-8 pt-2">
        {LINKS.map((l) => (
          <Magnetic key={l.href} strength={0.3}>
            <Link href={l.href} data-cursor="true" className="text-xs tracking-[0.1em] text-paper/70 hover:text-paper">
              {l.label}
            </Link>
          </Magnetic>
        ))}
      </div>

      <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-paper/50">
        <Link href="/terms" data-cursor="true" className="hover:text-paper">Terms &amp; Conditions</Link>
        <span aria-hidden>·</span>
        <Link href="/privacy" data-cursor="true" className="hover:text-paper">Privacy Policy</Link>
      </div>

      <a href="mailto:hello@taleandco.com" data-cursor="Write" className="text-sm text-paper/80 hover:text-paper">
        hello@taleandco.com
      </a>

      <span className="text-[11px] uppercase tracking-[0.16em] text-paper/40">
        © {new Date().getFullYear()} Tale&amp;Co. Studio · Dubai
      </span>
    </footer>
  );
}
