import type { Metadata } from "next";
import {
  Heebo,
  Frank_Ruhl_Libre,
  Allura,
  Playpen_Sans_Hebrew,
} from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteBackdrop } from "@/components/layout/SiteBackdrop";
import { CONTACT_EMAIL, SITE_URL, SOCIAL_PROFILES } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";

// Who runs the site, for Google's knowledge panel and to link our profiles.
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "Travel With The Lieders",
      alternateName: "משפחת לידר",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      email: CONTACT_EMAIL,
      sameAs: SOCIAL_PROFILES,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Travel With The Lieders",
      url: SITE_URL,
      inLanguage: "he",
      publisher: { "@id": `${SITE_URL}/#org` },
    },
  ],
};
import { Analytics } from "@vercel/analytics/next";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const frankRuhl = Frank_Ruhl_Libre({
  variable: "--font-frank-ruhl",
  subsets: ["hebrew", "latin"],
  display: "swap",
  weight: ["300", "400", "500", "700", "900"],
});

// Latin-only script accent (the "Lieders" signature, numerals, English words).
const allura = Allura({
  variable: "--font-allura",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

// Hebrew handwriting accent. Used for one short Hebrew word per section.
const playpen = Playpen_Sans_Hebrew({
  variable: "--font-playpen",
  subsets: ["hebrew", "latin"],
  display: "swap",
  weight: ["300", "400"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Travel With The Lieders — טיולים משפחתיים מהעולם",
    template: "%s | Travel With The Lieders",
  },
  description:
    "בלוג טיולים משפחתי אמיתי. סיפורים מהדרך, מסלולים מומלצים, וטיפים שעבדו לנו בפועל — לטיולים עם ילדים בארץ ובעולם.",
  openGraph: {
    title: "Travel With The Lieders",
    description:
      "בלוג טיולים משפחתי אמיתי — סיפורים מהדרך, מסלולים וטיפים לטיולים עם ילדים.",
    type: "website",
    locale: "he_IL",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${heebo.variable} ${frankRuhl.variable} ${allura.variable} ${playpen.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-ink">
        <SiteBackdrop />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <JsonLd data={siteJsonLd} />
        <Analytics />
      </body>
    </html>
  );
}
