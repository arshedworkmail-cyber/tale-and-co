"use client";

import Link from "next/link";
import Magnetic from "@/components/Magnetic";

export default function CTALink({
  href,
  children,
  strength = 0.25,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  return (
    <Magnetic strength={strength} className={className}>
      <Link
        href={href}
        data-cursor="true"
        className="mix-blend-difference inline-flex items-center justify-center whitespace-nowrap rounded-full bg-white px-6 py-[10px] font-grotesque text-xs tracking-[0.06em] text-black transition-transform duration-300 hover:scale-[1.04] sm:px-7 sm:py-3 sm:text-sm"
      >
        {children}
      </Link>
    </Magnetic>
  );
}
