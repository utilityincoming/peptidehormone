"use client";

import { controlStates } from "@/lib/interaction-states";
import { useState } from "react";

export function ShareCardCopy({
  name,
  xCard,
  linkedinCard,
  altText,
}: {
  name: string;
  xCard: string;
  linkedinCard: string;
  altText: string;
}) {
  const [status, setStatus] = useState("");
  const [copying, setCopying] = useState(false);
  async function copy(label: string, value: string) {
    setCopying(true);
    try {
      await navigator.clipboard.writeText(value);
      setStatus(label + " copied.");
    } catch {
      setStatus("Select the text below to copy it manually.");
    } finally {
      setCopying(false);
    }
  }
  const action = "inline-flex items-center min-h-11 text-accent underline underline-offset-4";
  return (
    <details data-share-card className="mt-5 max-w-prose text-sm leading-6 text-secondary [overflow-wrap:anywhere]">
      <summary className="cursor-pointer py-2 font-medium text-accent">Share the {name} catalog card</summary>
      <div className="space-y-3 border-l-2 border-ink/15 pl-4">
        <p>
          The card repeats the catalog half-life, evidence tier, receptor or target, and one primary citation.
          A missing half-life stays missing.
        </p>
        <div className="flex flex-wrap gap-x-5">
          <button disabled={copying} type="button" className={action} onClick={() => copy("X card", xCard)}>Copy X card</button>
          <button disabled={copying} type="button" className={action} onClick={() => copy("LinkedIn card", linkedinCard)}>Copy LinkedIn card</button>
          <button disabled={copying} type="button" className={action} onClick={() => copy("Alt text", altText)}>Copy alt text</button>
        </div>
        <p role="status">{status}</p>
        <pre className="select-all whitespace-pre-wrap font-sans text-ink/80">{xCard}</pre>
        <p className="select-all">{altText}</p>
      </div>
    </details>
  );
}

ShareCardCopy.states = controlStates("[data-share-card] button", "[data-share-card] [role=status]:empty");
