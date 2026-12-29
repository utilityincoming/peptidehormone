"use client";

import { controlStates } from "@/lib/interaction-states";
import { useState } from "react";

/** Copy the current URL, copy a text snapshot, or rasterize an SVG chart. */
export function ShareableToolControls({
  dataText,
  chartId,
  anchor,
  onCopied,
}: {
  dataText: string;
  chartId?: string;
  anchor?: string;
  onCopied?: (kind: "link" | "data") => void;
}) {
  const [note, setNote] = useState<string | null>(null);

  const [busy, setBusy] = useState(false);

  async function copy(kind: "link" | "data", text: string, success: string, fallback: string) {
    setBusy(true);
    try {
      await navigator.clipboard.writeText(text);
      setNote(success);
    } catch {
      setNote(fallback);
      return;
    } finally {
      setBusy(false);
    }
    onCopied?.(kind);
  }

  async function exportPng() {
    const svg = chartId ? document.getElementById(chartId) : null;
    if (!(svg instanceof SVGSVGElement)) {
      setNote("Chart is not ready.");
      return;
    }
    const xml = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const image = new Image();
    setBusy(true);
    setNote("Preparing chart…");
    try {
      image.src = url;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = Math.round(1200 * (image.height / image.width || 0.4));
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      const png = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve));
      if (!png) throw new Error("PNG unavailable");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(png);
      a.download = "peptide-half-life.png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      setNote("PNG download started.");
    } catch {
      setNote("Chart export failed. Copy the data or share the link instead.");
    } finally {
      URL.revokeObjectURL(url);
      setBusy(false);
    }
  }

  return (
    <div data-share-controls data-share-empty={!dataText || undefined} className="flex flex-wrap items-center gap-2">
      <button type="button" disabled={busy} onClick={() => copy("link", anchor ? new URL(`#${anchor}`, window.location.href).href : window.location.href, "Link copied.", "Clipboard unavailable. Copy the URL from your address bar.")} className="rounded-full border border-ink/15 px-3 py-1.5 text-xs text-ink/70 hover:border-accent/50 hover:text-accent">
        Copy shareable link
      </button>
      <button type="button" disabled={busy || !dataText} onClick={() => copy("data", dataText, "Data copied.", "Clipboard unavailable. Select and copy the displayed values.")} className="rounded-full border border-ink/15 px-3 py-1.5 text-xs text-ink/70 hover:border-accent/50 hover:text-accent">
        Copy data
      </button>
      {chartId && (
        <button type="button" disabled={busy} onClick={exportPng} className="rounded-full border border-ink/15 px-3 py-1.5 text-xs text-ink/70 hover:border-accent/50 hover:text-accent">
          Export chart as PNG
        </button>
      )}
      <span role="status" className="text-xs text-muted">{note}</span>
    </div>
  );
}

ShareableToolControls.states = controlStates("[data-share-controls] button", "[data-share-empty]");
