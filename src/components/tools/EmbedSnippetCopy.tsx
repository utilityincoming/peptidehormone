"use client";

import { controlStates } from "@/lib/interaction-states";
import { useState } from "react";

export function EmbedSnippetCopy({ snippet }: { snippet: string }) {
  const [status, setStatus] = useState("");
  const [copying, setCopying] = useState(false);
  async function copy() {
    setCopying(true);
    try {
      await navigator.clipboard.writeText(snippet);
      setStatus("Embed snippet copied.");
    } catch {
      setStatus("Select the snippet below to copy it manually.");
    } finally {
      setCopying(false);
    }
  }
  return (
    <div data-embed-snippet className="mt-3">
      <button
        disabled={copying}
        type="button"
        className="inline-flex min-h-11 items-center text-sm text-accent underline underline-offset-4"
        onClick={copy}
      >
        Copy embed snippet
      </button>
      <p role="status" className="text-sm leading-6 text-secondary">{status}</p>
      <pre tabIndex={0} aria-label="Embed snippet" className="mt-2 overflow-x-auto rounded-xl border border-ink/10 bg-panel/40 p-4 text-xs leading-5 text-ink/70">
        <code>{snippet}</code>
      </pre>
    </div>
  );
}

EmbedSnippetCopy.states = controlStates("[data-embed-snippet] button", "[data-embed-snippet] [role=status]:empty");
