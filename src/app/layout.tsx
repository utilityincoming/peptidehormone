import { FigureGuard } from "@/components/figure/FigureGuard";
import { ExperimentVisit } from "@/components/ExperimentVisit";
import { billingEnabled } from "@/lib/billing";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { IBM_Plex_Mono, Source_Sans_3, Source_Serif_4 } from "next/font/google";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, siteLd } from "@/lib/jsonld";

// None of these is preloaded: on a slow phone they delayed the first paint, and the
// fallbacks hold the same line breaks until the fonts arrive.
// Next only scales Times New Roman and Arial, which Linux and Android lack.
// The fallbacks named here are defined at the top of globals.css.
const sans = Source_Sans_3({
  variable: "--font-interface",
  subsets: ["latin"],
  preload: false,
  adjustFontFallback: false,
  fallback: ["Interface Arial", "Interface Roboto"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-identifier",
  weight: ["400", "500"],
  subsets: ["latin"],
  preload: false,
  // Every one of these is 0.6em per character, like IBM Plex Mono.
  adjustFontFallback: false,
  fallback: ["Courier New", "Liberation Mono", "Droid Sans Mono", "monospace"],
});

const serif = Source_Serif_4({
  variable: "--font-editorial",
  style: ["normal", "italic"],
  weight: "400",
  preload: false,
  subsets: ["latin"],
  adjustFontFallback: false,
  fallback: ["Editorial Times", "Editorial Noto"],
});

// Static optical size 60 for the masthead and large titles. This avoids
// downloading the full ranges of the weight and optical-size axes.
const display = localFont({
  variable: "--font-headline",
  src: [
    { path: "../assets/fonts/source-serif-4-display-500.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/source-serif-4-display-400-italic.woff2", weight: "400", style: "italic" },
  ],
  preload: false,
  adjustFontFallback: false,
  fallback: ["Headline Times", "Headline Noto"],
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
      className={`${sans.variable} ${mono.variable} ${serif.variable} ${display.variable} h-full antialiased`}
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
