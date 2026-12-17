import mark from "@/assets/brand.json";
import type { ReactElement } from "react";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Shared Open Graph image layout (1200×630). Satori-safe: flexbox + inline
// styles only, no Tailwind. Used by the opengraph-image route segments for the
// home page, family hubs, and hormone pages.

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

// Map a Tailwind accent class (from the families data) to its hex value.
export function accentHex(cls?: string): string {
  const map: Record<string, string> = {
    "text-accent": "#20584B",
    "text-accent-teal": "#2F6B52",
    "text-accent-blue": "#2C5F86",
    "text-accent-amber": "#865C27",
    "text-accent-purple": "#605A79",
    "text-accent-rose": "#885768",
  };
  return (cls && map[cls]) || "#20584B";
}

// The site's display face, bundled (latin subset, OFL — see src/assets/fonts)
// so share cards match the headings instead of falling back to a system sans.
// Satori cannot read woff2 or variable fonts, hence the static woff files.
// Every opengraph-image route passes this as ImageResponse's `fonts`.
const FONT_DIR = join(process.cwd(), "src/assets/fonts");
let fontCache: Promise<
  { name: string; data: Buffer; weight: 400 | 600; style: "normal" }[]
> | null = null;

export function ogFonts() {
  fontCache ??= Promise.all(
    [...([400, 600] as const).map(async (weight) => ({
      name: "Space Grotesk",
      data: await readFile(join(FONT_DIR, `space-grotesk-latin-${weight}-normal.woff`)),
      weight,
      style: "normal" as const,
    })), readFile(join(FONT_DIR, "scientific-symbols.woff")).then(data => ({
      name: "Scientific Symbols", data, weight: 400 as const, style: "normal" as const,
    }))],
  );
  return fontCache;
}

const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${mark.viewBox}" fill="none"><path d="${mark.stroke}" stroke="${mark.coral}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const MONOGRAM_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${mark.monogramViewBox}" fill="none"><path d="${mark.monogram}" stroke="${mark.coral}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const MONOGRAM_URI = `data:image/svg+xml,${encodeURIComponent(MONOGRAM_SVG)}`;
const grid = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><g fill="none" stroke="#c9d5cc"><path d="M42 0v630M1158 0v630M0 42h1200M0 588h1200"/>${Array.from({length:24}, (_,i) => `<path d="M${i*50} 37v10M${i*50} 583v10"/>`).join("")}</g></svg>`;
const MARK_URI = `data:image/svg+xml,${encodeURIComponent(MARK_SVG)}`;

export function ogImage({
  eyebrow,
  title,
  subtitle,
  accent = "#20584B",
  art,
  credit,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  accent?: string;
  /** Optional graphic rendered under the subtitle (Satori-safe markup). */
  art?: ReactElement;
  /** Mono source line. Defaults to the site name. */
  credit?: string;
}): ReactElement {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        backgroundColor: "#F5F6F0",
        border: "1px solid #5C6B64",
        borderLeft: `2px solid ${accent}`,
        color: "#182B37",
        fontFamily: "Space Grotesk, Scientific Symbols, sans-serif",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={`data:image/svg+xml,${encodeURIComponent(grid)}`} width={1200} height={630} style={{position:"absolute", top:0, left:0}} />
      <img alt="" src={MONOGRAM_URI} width={96} height={48} style={{position:"absolute", top:48, right:48}} />
      <img alt="" src={MONOGRAM_URI} width={96} height={48} style={{position:"absolute", bottom:48, right:48}} />
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img width={48} height={48} src={MARK_URI} alt="" />
        <div style={{ display: "flex", fontSize: 28, fontWeight: 600, letterSpacing: "-0.01em" }}>
          Peptide Hormone
        </div>
      </div>

      {/* Body */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 24,
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            color: accent,
            marginBottom: 22,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 60 ? 52 : 66,
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              display: "flex",
              fontSize: 30,
              lineHeight: 1.35,
              color: "#4A5964",
              marginTop: 26,
              maxWidth: 920,
            }}
          >
            {subtitle}
          </div>
        )}
        {art}
      </div>

      {/* Footer */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", fontSize: 18, letterSpacing: "0.04em", color: "#40554A" }}>
          {credit ?? "peptidehormone.com"}
        </div>
      </div>
    </div>
  );
}
