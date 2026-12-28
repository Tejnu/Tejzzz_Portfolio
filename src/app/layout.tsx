import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CursorLabel } from "@/components/motion/CursorLabel";
import { Providers } from "@/components/motion/Providers";
import { contact, site, socials } from "@/content/site";
import "./globals.css";

// The optical-size axis is what turns Inter into Inter Display at large sizes.
const inter = Inter({ subsets: ["latin", "latin-ext"], axes: ["opsz"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000000" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Tejzzz",
  description: site.description,
  url: site.url,
  email: contact.email,
  telephone: contact.phone,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  sameAs: socials.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only z-60 bg-paper px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main" className="pt-16 md:pt-22">
            {children}
          </main>
          <Footer />
          <CursorLabel />
        </Providers>
      </body>
    </html>
  );
}
