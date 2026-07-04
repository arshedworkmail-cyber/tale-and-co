import type { Metadata } from "next";
import { Archivo, Special_Elite } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

const grotesque = Archivo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-grotesque",
  display: "swap",
});

// Special Elite ships as a single 400 weight, no italic — use it at its
// natural weight everywhere; don't force font-style: italic onto it.
const typewriter = Special_Elite({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-typewriter",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Tale&Co. — Brand Storytellers", template: "%s — Tale&Co." },
  description: "Your brand. A tale well told. A branding and social media studio in Dubai.",
  openGraph: {
    title: "Tale&Co. — Brand Storytellers",
    description: "Your brand. A tale well told.",
    locale: "en_AE",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${grotesque.variable} ${typewriter.variable}`}>
      <body>
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[150]" />
        <Cursor />
        <Nav />
        <SmoothScroll>
          <PageTransition>{children}</PageTransition>
        </SmoothScroll>
        <Footer />
      </body>
    </html>
  );
}
