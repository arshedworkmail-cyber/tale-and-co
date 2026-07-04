import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import CTALink from "@/components/CTALink";

export const metadata: Metadata = {
  title: "Tale&Co. — Brand Storytellers",
};

export default function Home() {
  return (
    <>
      <Hero />

      <section className="bg-paper px-5 py-[clamp(80px,13vh,140px)] sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1100px] flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between">
          <Manifesto
            compact
            text="We are not a marketing agency. We are the keepers of narrative for houses built to last."
          />
          <Link
            href="/about"
            data-cursor="true"
            className="whitespace-nowrap font-grotesque text-sm tracking-[0.04em] text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
          >
            Read our manifesto →
          </Link>
        </div>
      </section>

      <section className="invert-selection bg-ink px-5 py-[clamp(90px,15vh,160px)] text-center text-paper sm:px-10 lg:px-16">
        <h2 className="mx-auto max-w-[16ch] font-grotesque text-[clamp(24px,4.4vw,52px)] font-medium leading-tight tracking-display">
          Ready to have your story told properly?
        </h2>
        <CTALink href="/contact" strength={0.25} className="mt-10 inline-block">
          Begin your tale
        </CTALink>
      </section>
    </>
  );
}
