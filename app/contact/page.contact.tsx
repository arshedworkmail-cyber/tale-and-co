import type { Metadata } from "next";
import Enquiry from "@/components/Enquiry";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <section className="px-5 py-[clamp(130px,16vh,180px)] sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-28">
        {/* Left — info */}
        <div>
          <span className="mb-6 block text-xs uppercase tracking-[0.28em] text-ink/50 sm:mb-8">Get in touch</span>
          <h1 className="mb-10 block font-grotesque text-[clamp(34px,8vw,88px)] font-medium leading-[0.98] tracking-display sm:mb-14">
            Let&apos;s begin your tale.
          </h1>

          <div className="mb-9 flex flex-col gap-6 sm:mb-10 sm:gap-7">
            <div className="border-t border-ink/15 pt-4">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.22em] text-ink/50">Enquiries</span>
              <a
                href="mailto:hello@taleandco.com"
                data-cursor="Write"
                className="text-xl font-medium tracking-tight hover:text-ink/70 sm:text-2xl lg:text-3xl"
              >
                hello@taleandco.com
              </a>
            </div>
            <div className="border-t border-ink/15 pt-4">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.22em] text-ink/50">Studio</span>
              <p className="text-base leading-snug sm:text-lg lg:text-xl">
                Gate Village 04, DIFC
                <br />
                Dubai, United Arab Emirates
              </p>
            </div>
            <div className="border-t border-ink/15 pt-4">
              <span className="mb-1 block text-[11px] uppercase tracking-[0.22em] text-ink/50">Hours</span>
              <p className="text-base sm:text-lg lg:text-xl">Sun – Thu, 9 – 6 GST</p>
            </div>
          </div>

          <div className="relative mb-7 aspect-[16/10] w-full overflow-hidden border border-ink/15 grayscale contrast-125 sm:mb-8">
            <iframe
              title="Tale&Co. studio location — DIFC, Dubai"
              src="https://www.google.com/maps?q=DIFC,+Dubai,+United+Arab+Emirates&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <p className="max-w-[34ch] text-sm leading-relaxed text-ink/60">
            We take on a limited number of engagements each year. If your house is ready to be
            told well, we would like to hear from you.
          </p>
        </div>

        {/* Right — form */}
        <div>
          <Enquiry />
        </div>
      </div>
    </section>
  );
}
