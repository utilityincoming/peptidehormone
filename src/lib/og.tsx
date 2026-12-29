import { familyGlyph } from "@/components/FamilyEmblem";
import { familyIndex } from "./family-index";
import type { PeptideSequence } from "./sequences";
import { sequenceStrip } from "./sequence-strip";
import { chainSvg } from "./chain.mjs";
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

const MARK_URI = `data:image/svg+xml,${encodeURIComponent(chainSvg(mark))}`;

export function ogImage({
  familySlug,
  sequence,
  eyebrow,
  title,
  subtitle,
  accent = "#0F5E63",
  art,
  credit,
}: {
  familySlug?: string;
  sequence?: PeptideSequence;
  eyebrow: string;
  title: string;
  subtitle?: string;
  accent?: string;
  /** Optional graphic rendered under the subtitle (Satori-safe markup). */
  art?: ReactElement;
  /** Source line. Defaults to the site name. */
  credit?: string;
}): ReactElement {
  const position = familySlug && familyIndex(familySlug);
  const strip = sequenceStrip(sequence);
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "52px 68px",
        backgroundColor: "#F2ECE1",
        borderLeft: `8px solid ${accent}`,
        color: "#14110F",
        fontFamily: "Libre Caslon Text, Scientific Symbols, serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img width={48} height={48} src={MARK_URI} alt="" />
        <div style={{ display: "flex", fontFamily: "Libre Caslon Display, Libre Caslon Text, serif", alignItems: "center", fontSize: 32, fontWeight: 400, letterSpacing: "0.01em" }}>
          <div>Peptide</div>
          <div style={{ marginLeft: 7, fontFamily: "Libre Caslon Text, serif", fontStyle: "italic", color: mark.light.chain }}>Hormone</div>
        </div>
        {position && familySlug && (
          <div style={{ display: "flex", alignItems: "center", marginLeft: "auto", color: accent, fontSize: 20, letterSpacing: "0.08em" }}>
            <div style={{ marginRight: 16 }}>{`FAMILY ${position.number} / ${position.total}`}</div>
            <svg width={56} height={56} viewBox="0 0 96 96" color={accent}>
              {familyGlyph(familySlug)}
            </svg>
          </div>
        )}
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
            marginBottom: 16,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            display: "flex",
            fontFamily: "Libre Caslon Display, Libre Caslon Text, serif",
            fontSize: title.length > 90 ? 44 : title.length > (strip ? 32 : 60) ? 52 : 64,
            fontWeight: 400,
            lineHeight: 1.08,
            letterSpacing: "0",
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
              fontSize: strip || subtitle.length > 160 ? 26 : 30,
              lineHeight: 1.3,
              color: "#3A332C",
              marginTop: 18,
              maxWidth: 1000,
            }}
          >
            {subtitle}
          </div>
        )}
        {art}
      </div>

      {/* One tick per position in the recorded backbone, in chain order. */}
      {strip && (
        <div style={{ display: "flex", flexDirection: "column", color: accent, fontSize: 20 }}>
          <div style={{ display: "flex", marginBottom: 6 }}>{`Catalog sequence · ${strip.form}`}</div>
          {strip.rows.map(row => (
            <div key={row.id} style={{ display: "flex", alignItems: "center", gap: 16, height: 26 }}>
              <svg width={row.width} height={16} viewBox={`0 0 ${row.width} 16`}>
                <path d={row.ticks} stroke={accent} strokeWidth={row.stroke} fill="none" />
              </svg>
              <div>{`${row.id ? row.id + " · " : ""}${row.count} residues`}</div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #C7BEAC", paddingTop: 14 }}>
        <div style={{ display: "flex", fontSize: 18, letterSpacing: "0.04em", color: "#3A332C" }}>
          {credit ?? "peptidehormone.com"}
        </div>
        {credit && <div style={{ color: mark.light.chain, fontSize: 18, flexShrink: 0, marginLeft: 24 }}>peptidehormone.com</div>}
      </div>
    </div>
  );
}
