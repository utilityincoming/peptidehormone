import { FigureGuard } from "@/components/figure/FigureGuard";
import { ExperimentVisit } from "@/components/ExperimentVisit";
import { billingEnabled } from "@/lib/billing";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Libre_Caslon_Display, Libre_Caslon_Text } from "next/font/google";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, siteLd } from "@/lib/jsonld";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const caslonDisplay = Libre_Caslon_Display({
  variable: "--font-caslon",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const caslonText = Libre_Caslon_Text({
  variable: "--font-caslon-text",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Peptide Hormone — the peptide hormone catalog, graded by evidence",
    template: "%s · Peptide Hormone",
  },
  description:
    "A catalog of peptide hormones with mechanisms, evidence grades, linked records and pharmacokinetic tools.",
  openGraph: {
    title: "Peptide Hormone",
    description:
      "The catalog of peptide science — families, molecules, and the evidence behind them. Each entry links to its sources.",
    url: "https://peptidehormone.com",
    siteName: "Peptide Hormone",
    type: "website",
  },
  // Large-image card site-wide. Title, description, and image are left unset so
  // that X falls back to each page's own og:* tags — keeping cards per-page
  // correct without repeating them on every route.
  twitter: {
    card: "summary_large_image",
  },
  // Google Search Console "HTML tag" verification. Set GOOGLE_SITE_VERIFICATION
  // to the content value GSC gives you; unset, no tag is emitted. (DNS or the
  // Vercel integration verify the property too — this is the fallback that
  // needs no domain access.)
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${caslonDisplay.variable} ${caslonText.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {/* Keyboard escape hatch past the sticky header and nav. Visually hidden
            until focused, then pinned over the header. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:font-medium focus:text-surface-deep focus:outline-none focus:ring-2 focus:ring-ink/40"
        >
          Skip to content
        </a>
        <span hidden dangerouslySetInnerHTML={{ __html: "<!-- 360° · Every claim should lead back to its source. -->" }} />
        <JsonLd data={siteLd()} />
        {process.env.NODE_ENV === "development" && <FigureGuard />}
        {children}
        <SiteAnalytics />
        {!billingEnabled() && <ExperimentVisit />}
        <SpeedInsights />
      </body>
    </html>
  );
}
