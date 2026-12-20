"use client";

import { controlStates } from "@/lib/interaction-states";
import { citationCopied } from "./LandscapeEngagement";
import { useRef, useState } from "react";

export function Citation({ permalink }: { permalink: string }) {
  const [format, setFormat] = useState("Plain text");
  const [accessed, setAccessed] = useState("");
  const [status, setStatus] = useState("");
  const [copying, setCopying] = useState(false);
  const text = useRef<HTMLParagraphElement>(null);

  async function copy() {
    const node = text.current;
    if (!node) return;
    setCopying(true);
    try {
      await navigator.clipboard.writeText(node.innerText);
    } catch {
      window.getSelection()?.selectAllChildren(node);
      setStatus("Copy the selected citation manually.");
      return;
    } finally {
      setCopying(false);
    }
    setStatus("Citation copied.");
    citationCopied(format);
  }

  return (
    <>
      <p ref={text} className="mt-2 max-w-3xl text-sm leading-6 text-secondary">
        {format === "APA" ? (
          <>Peptide Hormone. (2026, December 14). <cite>Q4 2026 peptide development landscape</cite>. </>
        ) : format === "Vancouver" ? (
          <>Peptide Hormone. Q4 2026 Peptide Development Landscape [Internet]. 2026 Dec 14 [cited {accessed}]. Available from: </>
        ) : (
          <>Peptide Hormone. <cite>Q4 2026 Peptide Development Landscape</cite>. Published{" "}
            <time dateTime="2026-12-14">December 14, 2026</time>. </>
        )}
        <a className="[overflow-wrap:anywhere]" href={permalink}>{permalink}</a>
      </p>
      <div data-citation-controls className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <select disabled={copying} aria-label="Citation format" value={format} onChange={event => {
          if (event.target.value === "Vancouver") {
            const today = new Date();
            const month = today.toLocaleString("en-US", { month: "short" });
            setAccessed(`${today.getFullYear()} ${month} ${today.getDate()}`);
          }
          setFormat(event.target.value);
          setStatus("");
        }} className="min-h-11 rounded-lg border border-ink/30 bg-panel px-3">
          <option>Plain text</option>
          <option>APA</option>
          <option>Vancouver</option>
        </select>
        <button disabled={copying} type="button" onClick={copy} className="min-h-11 cursor-pointer rounded-lg bg-ink px-4 font-semibold text-surface">
          Copy citation
        </button>
        <span role="status">{status}</span>
      </div>
    </>
  );
}

Citation.states = controlStates(
  "[data-citation-controls] :is(select, button)",
  "[data-citation-controls] [role=status]:empty",
);
