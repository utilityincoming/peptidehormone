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
    "text-accent": "#0F5E63",
    "text-accent-teal": "#0F5E63",
    "text-accent-blue": "#7A2B2B",
    "text-accent-amber": "#6B5424",
    "text-accent-purple": "#7A2B2B",
    "text-accent-rose": "#7A2B2B",
  };
  return (cls && map[cls]) || "#0F5E63";
}

// The site's display face, bundled (latin subset, OFL — see src/assets/fonts)
// so share cards match the headings instead of falling back to a system sans.
// Satori cannot read woff2 or variable fonts, hence the static woff files.
// Every opengraph-image route passes this as ImageResponse's `fonts`.
const FONT_DIR = join(process.cwd(), "src/assets/fonts");
let fontCache: Promise<
  { name: string; data: Buffer; weight: 400; style: "normal" | "italic" }[]
> | null = null;

export function ogFonts() {
  fontCache ??= Promise.all([
    readFile(join(FONT_DIR, "libre-caslon-display-latin-400-normal.woff")).then(data => ({
      name: "Libre Caslon Display", data, weight: 400 as const, style: "normal" as const,
    })),
    readFile(join(FONT_DIR, "libre-caslon-text-latin-400-normal.woff")).then(data => ({
      name: "Libre Caslon Text", data, weight: 400 as const, style: "normal" as const,
    })),
    readFile(join(FONT_DIR, "libre-caslon-text-latin-400-italic.woff")).then(data => ({
      name: "Libre Caslon Text", data, weight: 400 as const, style: "italic" as const,
    })),
    readFile(join(FONT_DIR, "scientific-symbols.woff")).then(data => ({
      name: "Scientific Symbols", data, weight: 400 as const, style: "normal" as const,
    })),
  ]);
  return fontCache;
}

function ligandBar(shift = 0) {
  const { native, analog, bond } = mark;
  return `<g transform="translate(${shift} 0)"><rect x="${bond.x}" y="${bond.y}" width="${bond.width}" height="${bond.height}" fill="${mark.ligand}"/><circle cx="${native.cx}" cy="${native.cy}" r="${native.r}" fill="${mark.teal}"/><circle cx="${analog.cx}" cy="${analog.cy}" r="${analog.r}" fill="${mark.oxblood}"/></g>`;
}
const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${mark.viewBox}">${ligandBar()}</svg>`;
const MONOGRAM_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${mark.monogramViewBox}">${ligandBar(mark.monogramShift)}</svg>`;
const MONOGRAM_URI = `data:image/svg+xml,${encodeURIComponent(MONOGRAM_SVG)}`;
const grid = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><g fill="none" stroke="#A98B4E"><path d="M42 0v630M1158 0v630M0 42h1200M0 588h1200"/>${Array.from({length:24}, (_,i) => `<path d="M${i*50} 37v10M${i*50} 583v10"/>`).join("")}</g></svg>`;
const MARK_URI = `data:image/svg+xml,${encodeURIComponent(MARK_SVG)}`;

export function ogImage({
  eyebrow,
  title,
  subtitle,
  accent = "#0F5E63",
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
        backgroundColor: "#F2ECE1",
        border: "1px solid #A98B4E",
        borderLeft: `2px solid ${accent}`,
        color: "#14110F",
        fontFamily: "Libre Caslon Text, Scientific Symbols, serif",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={`data:image/svg+xml,${encodeURIComponent(grid)}`} width={1200} height={630} style={{position:"absolute", top:0, left:0}} />
      <img alt="" src={MONOGRAM_URI} width={96} height={48} style={{position:"absolute", top:48, right:48}} />
      <img alt="" src={MONOGRAM_URI} width={96} height={48} style={{position:"absolute", bottom:48, right:48}} />
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img width={48} height={48} src={MARK_URI} alt="" />
        <div style={{ display: "flex", fontFamily: "Libre Caslon Display, Libre Caslon Text, serif", fontSize: 28, fontWeight: 400, letterSpacing: "0.01em" }}>
          Peptide Hormone
        </div>
      </div>

      {/* Body */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: 22,
            textTransform: "uppercase",
            letterSpacing: "0.16em",
            color: accent,
            marginBottom: 22,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "Libre Caslon Display, Libre Caslon Text, serif",
            fontSize: title.length > 60 ? 52 : 64,
            fontWeight: 400,
            lineHeight: 1.08,
            letterSpacing: "0",
            textShadow: "2px 1px 0 #7A2B2B",
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              display: "flex",
              fontFamily: "Libre Caslon Text, serif",
              fontStyle: "italic",
              fontSize: 30,
              lineHeight: 1.4,
              color: "#3A332C",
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
        <div style={{ display: "flex", fontSize: 18, letterSpacing: "0.04em", color: "#3A332C" }}>
          {credit ?? "peptidehormone.com"}
        </div>
      </div>
    </div>
  );
}
