"use client";

import { controlStates } from "@/lib/interaction-states";
import { track } from "@vercel/analytics";
import { useEffect, useState, type FormEvent } from "react";

export default function Receipt() {
  const [code, setCode] = useState<string | null>();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/pass/receipt", { signal: controller.signal })
      .then(r => r.ok ? r.json() : null)
      .then(data => setCode(data?.code || null))
      .catch(() => { if (!controller.signal.aborted) setCode(null); });
    return () => controller.abort();
  }, []);
  useEffect(() => {
    if (!code) return;
    try {
      if (sessionStorage.getItem("receipt-seen")) return;
      sessionStorage.setItem("receipt-seen", "yes");
    } catch { /* Storage is optional. */ }
    track("checkout_completed");
  }, [code]);
  async function recover(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    setBusy(true);
    try {
      const r = await fetch("/api/pass/recover", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }),
      });
      setStatus(r.ok ? "If an unused code matches that address, check your inbox and spam folder." :
        r.status === 429 ? "Too many requests. Try again in an hour." : "Email recovery is unavailable. Please try later.");
    } catch { setStatus("Check your connection and try again."); }
    finally { setBusy(false); }
  }
  return <>
    <div className="min-h-48 rounded-xl border border-ink/15 bg-panel p-5 leading-6" role="status">
      {code ? <>
        <p className="font-medium text-accent">Payment confirmed</p>
        <code className="my-3 block select-all break-all text-lg font-semibold">{code}</code>
        <p>Copy this single-use code. When your free questions run out, enter it in the Research Pass box on the device you want to use for the next year.</p>
      </> : code === undefined ? "Checking your payment…" :
        "No confirmed payment found in this browser. If you just paid, check your email or refresh this page in a few minutes. Please don’t pay again."}
    </div>
    <a href="/research" className="my-6 inline-block font-semibold text-accent underline">Open the Research agent →</a>
    <form method="post" data-recovery aria-busy={busy} onSubmit={recover} className="border-t border-ink/15 pt-6">
      <h2 className="font-display text-xl font-semibold">Lost your code?</h2>
      <label className="my-3 block text-sm" htmlFor="email">Enter your checkout email to recover an unused code.</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input className="min-w-0 flex-1 rounded-lg border border-ink/30 p-3" type="email" id="email" name="email" autoComplete="email" maxLength={254} required />
        <button disabled={busy} className="rounded-lg bg-accent px-5 py-3 font-medium text-surface-deep">{busy ? "Checking…" : "Email my code"}</button>
      </div>
      <p role="status" data-error={status && !status.startsWith("If") ? true : undefined} className="mt-3 text-sm">{status}</p>
    </form>
  </>;
}

Receipt.states = {
  ...controlStates("[data-recovery] button", "[data-recovery] input:invalid"),
  loading: "[data-recovery][aria-busy=true]",
  error: "[data-recovery] [data-error]",
};
