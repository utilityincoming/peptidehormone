"use client";

import { controlStates } from "@/lib/interaction-states";
import { useState, type FormEvent } from "react";

export default function UpdatesForm({confirm = false}: {confirm?:boolean}) {
  const [status, setStatus] = useState(0);
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    const body = confirm ? {token:location.hash.slice(1)} : {email:new FormData(event.currentTarget).get("email")};
    try {
      const response = await fetch("/api/updates", {
        method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body),
      });
      setStatus(response.status);
      if (confirm && response.ok) history.replaceState(null, "", location.pathname);
    } catch { setStatus(503); }
    finally { setBusy(false); }
  }
  return <form data-updates method="post" onSubmit={submit} aria-busy={busy} className="@container">
    {!confirm && <label className="text-sm" htmlFor="updates-email">Email address</label>}
    <div className="mt-1 flex flex-col gap-2 @md:flex-row">
      {!confirm && <input id="updates-email" type="email" name="email" required autoComplete="email" maxLength={254}
        className="min-w-0 flex-1 rounded-lg border border-ink/30 bg-surface p-2" />}
      <button disabled={busy || status === 200 || status === 202} className="min-h-11 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-surface-deep">
        {busy ? "Please wait…" : confirm ? "Confirm subscription" : "Send confirmation"}
      </button>
    </div>
    <p role="status" data-error={status >= 400 || undefined} className="mt-2 text-sm">
      {status === 200 ? "You’re subscribed to evidence updates." :
        status === 202 ? "Check your email for a link that expires in 24 hours." :
        status === 429 ? "Too many requests. Please try again in an hour." :
        status === 400 && !confirm ? "Check the email address and try again." :
        status && confirm ? <>We couldn’t confirm this link. <a className="underline" href="/insights">Request a new one on Insights.</a></> :
        status ? "Email is unavailable. Please try later." : null}
    </p>
  </form>;
}

UpdatesForm.states = {
  ...controlStates("[data-updates] button", "[data-updates] input:invalid"),
  loading: "[data-updates][aria-busy=true]",
  error: "[data-updates] [data-error]",
};
