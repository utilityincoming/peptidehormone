"use client";

import { controlStates } from "@/lib/interaction-states";
import { useState } from "react";

export function ShareAnswer({content, proof}: {content:string; proof:string}) {
  const [link, setLink] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function save() {
    setBusy(true);
    try {
      const response = await fetch("/api/answers", {
        method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({content, proof}),
      });
      if (!response.ok) throw new Error();
      setLink(location.origin + (await response.json()).path);
      setError("");
    } catch { setError("Unable to save. Only answers from the past day can be shared."); }
    finally { setBusy(false); }
  }
  return <details data-share aria-busy={busy} className="mt-3 text-sm">
    <summary className="cursor-pointer font-medium text-accent">Save/share answer</summary>
    <p>Anyone with the link can read this answer for seven days. Check it for personal details first. Your chat history stays private.</p>
    {link ? <input aria-label="Answer link" className="w-full rounded border border-ink/30 p-2" readOnly value={link} onFocus={e => e.target.select()} />
      : <button disabled={busy} onClick={save} className="py-2 underline">{busy ? "Saving…" : "Create link"}</button>}
    {error && <p role="alert">{error}</p>}
  </details>;
}

ShareAnswer.states = {
  ...controlStates("[data-share] button", "[data-share]:not([open])"),
  loading: "[data-share][aria-busy=true]",
  error: "[data-share] [role=alert]",
};
