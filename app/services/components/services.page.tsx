import type { Metadata } from "next";
import ServicesList from "@/components/ServicesList";
import CTALink from "@/components/CTALink";

export const metadata: Metadata = { title: "Services" };

const PROCESS = [
  { n: "01", title: "Discover", copy: "Immersion in the brand's history, ambition and the market it intends to command." },
  { n: "02", title: "Define", copy: "Positioning and narrative architecture: the spine every future decision hangs from." },
  { n: "03", title: "Design", copy: "Identity and digital presence, given considered form." },
  { n: "04", title: "Deliver", copy: "A measured rollout across the channels that matter, not merely the ones that trend." },
];

export default function Services() {
  return (
    <>
      <section className="px-5 py-[clamp(130px,18vh,200px)] sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1100px]">
          <span className="mb-6 block text-xs uppercase tracking-[0.28em] text-ink/50 sm:mb-8">Capabilities</span>
          <h1 className="block font-grotesque text-[clamp(30px,7vw,74px)] font-medium leading-[1.05] tracking-display">
            Three disciplines. One tale.
          </h1>
          <p className="mt-7 max-w-[52ch] text-base leading-relaxed text-ink/60 sm:mt-8 sm:text-lg">
            Each discipline stands on its own. Together, they make a brand impossible to mistake for another.
          </p>
        </div>
      </section>

      <ServicesList />

      <section className="px-5 py-[clamp(80px,14vh,150px)] sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1400px]">
          <span className="mb-10 block text-xs uppercase tracking-[0.28em] text-ink/50 sm:mb-14">How we work</span>
          <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
            {PROCESS.map((p) => (
              <div key={p.n} className="border-t border-ink/15 pt-6">
                <span className="font-typewriter text-sm tracking-manuscript text-ink/40">{p.n}</span>
                <h3 className="mb-2 mt-2 text-lg font-medium tracking-tight sm:text-xl">{p.title}</h3>
                <p className="text-sm leading-relaxed text-ink/60">{p.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="invert-selection bg-ink px-5 py-[clamp(80px,14vh,150px)] text-center text-paper sm:px-10 lg:px-16">
        <h2 className="mx-auto max-w-[16ch] font-grotesque text-[clamp(24px,4.4vw,52px)] font-medium leading-tight tracking-display">
          Discuss your project with us.
        </h2>
        <CTALink href="/contact" strength={0.25} className="mt-9 inline-block sm:mt-10">
          Discuss your project
        </CTALink>
      </section>
    </>
  );
}
