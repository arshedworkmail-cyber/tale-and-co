import type { Metadata } from "next";
import Link from "next/link";
import Manifesto from "@/components/Manifesto";
import ParallaxImage from "@/components/ParallaxImage";
import CTALink from "@/components/CTALink";

export const metadata: Metadata = { title: "About" };

const PRINCIPLES = [
  { n: "I", title: "Discretion", copy: "We work quietly, for a small number of houses at a time." },
  { n: "II", title: "Craft over speed", copy: "Nothing leaves the studio until it is right, not merely on time." },
  { n: "III", title: "Story before surface", copy: "Every visual decision answers to a narrative one." },
];

export default function About() {
  return (
    <>
      <section className="invert-selection bg-ink px-5 py-[clamp(130px,18vh,200px)] text-paper sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1100px]">
          <span className="mb-6 block text-xs uppercase tracking-[0.28em] text-paper/60 sm:mb-8">
            About Tale&amp;Co.
          </span>
          <h1 className="block font-grotesque text-[clamp(30px,7vw,74px)] font-medium leading-[1.05] tracking-display">
            We are not a marketing agency.
          </h1>
          <p className="mt-7 max-w-[52ch] text-base leading-relaxed text-paper/70 sm:mt-8 sm:text-lg">
            Tale&amp;Co. is a strategic partner to houses that intend to endure — brand architecture,
            digital identity and social presence, composed as one continuous story rather than three
            separate services.
          </p>
        </div>
      </section>

      <section className="bg-paper px-5 py-[clamp(80px,14vh,150px)] sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1100px]">
          <Manifesto text="We are the keepers of narrative for houses built to last. Before a single pixel or a single post, we find the truth beneath the name, the reason a brand deserves to be remembered, and we compose it into a legacy the world can feel. Strategy is the architecture. Story is the soul. We build both." />
        </div>
      </section>

      <section className="invert-selection bg-ink px-5 py-[clamp(50px,9vh,90px)] sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1100px]">
          <ParallaxImage alt="Selected work" caption="Selected work, shown by invitation" />
        </div>
      </section>

      <section className="px-5 py-[clamp(80px,14vh,150px)] sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1100px] divide-y divide-ink/15 border-y border-ink/15">
          {PRINCIPLES.map((p) => (
            <div
              key={p.n}
              className="grid grid-cols-[2rem_1fr] gap-x-6 gap-y-3 py-7 sm:grid-cols-[3rem_13rem_1fr] sm:items-baseline sm:gap-x-8 sm:py-8"
            >
              <span className="font-typewriter text-base tracking-manuscript text-ink/50 sm:text-lg">{p.n}</span>
              <span className="text-lg font-medium tracking-tight sm:text-xl">{p.title}</span>
              <p className="col-span-2 max-w-[46ch] text-sm text-ink/60 sm:col-span-1 sm:text-base">{p.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="invert-selection bg-ink px-5 py-[clamp(80px,14vh,150px)] text-center text-paper sm:px-10 lg:px-16">
        <h2 className="mx-auto max-w-[16ch] font-grotesque text-[clamp(24px,4.4vw,52px)] font-medium leading-tight tracking-display">
          Ready to have your story told properly?
        </h2>
        <CTALink href="/contact" strength={0.25} className="mt-9 inline-block sm:mt-10">
          Start a conversation
        </CTALink>
      </section>
    </>
  );
}
