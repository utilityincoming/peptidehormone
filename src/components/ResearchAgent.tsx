"use client";

import { useEffect, useRef, useState, type ComponentProps, type FormEvent } from "react";
import Link from "next/link";
import { ShareAnswer } from "./ShareAnswer";
import { responseLines } from "@/lib/response-lines";
import { measure } from "@/lib/experiment";
import { track } from "@vercel/analytics";
import { useSearchParams } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { controlStates } from "@/lib/interaction-states";
import { TIERS, type Tier } from "@/lib/evidence/types";
import type { Citation, SearchLog } from "@/lib/research-sources";
import { RESEARCH_PROMPTS } from "@/lib/research-prompts";

type AnswerState = "complete" | "no-grounding" | "citation-failed" | "stopped";
const storageKey = "research-transcript-v1";

interface Msg {
  proof?: string;
  state?: AnswerState;
  searches?: SearchLog[];
  citations?: Citation[];
  weakest?: Tier | null;
  role: "user" | "assistant";
  content: string;
}

/** What /api/pass reports: whether metering is on, and where this reader stands. */
interface PassStatus {
  token?: string;
  billing?: boolean;
  busy?: boolean;
  readyAt?: number;
  cooldown?: number;
  enabled: boolean;
  pass: boolean;
  remaining: number | null;
  limit: number | null;
  checkoutUrl: string | null;
}

export default function ResearchAgent({ vendorHosts }: { vendorHosts: string[] }) {
  const searchParams = useSearchParams();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [partial, setPartial] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<PassStatus | null>(null);
  const [exhausted, setExhausted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sentInitial = useRef(false);

  const trap = useRef<HTMLInputElement>(null);
  const [seconds, setSeconds] = useState(0);
  const [queued, setQueued] = useState(0);
  const startedAt = useRef(0);

  function countdown(value = 0) {
    startedAt.current = Date.now() + value * 1000;
    setSeconds(value);
  }
  useEffect(() => {
    if (!seconds) return;
    const timer = setInterval(() => setSeconds(Math.max(0, Math.ceil((startedAt.current - Date.now()) / 1000))), 250);
    return () => clearInterval(timer);
  }, [seconds]);

  const [attempt, setAttempt] = useState(0);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/pass", { cache: "no-store", signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]) })
      .then(async r => {
        if (!r.ok) throw new Error();
        const s: PassStatus = await r.json();
        if (!s.enabled || !s.token) throw new Error();
        if (controller.signal.aborted) return;
        setStatus(s);
        countdown(s.cooldown);
        setQueued(s.readyAt || 0);
        setExhausted(!s.pass && s.remaining === 0);
      })
      .catch(() => {
        if (!controller.signal.aborted) setUnavailable(true);
      });
    return () => controller.abort();
  }, [attempt]);

  function retrySession() {
    setUnavailable(false);
    setStatus(null);
    setError(null);
    setAttempt(n => n + 1);
  }

  const [ready, setReady] = useState(false);
  const [offline, setOffline] = useState(false);
  const [rateLimited, setRateLimited] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const active = useRef<AbortController | null>(null);
  const fragment = useRef("");

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? "[]");
      if (Array.isArray(saved) && saved.every(m => m && ["assistant", "user"].includes(m.role) && typeof m.content === "string")) setMessages(saved);
    } catch { /* Browser storage can be unavailable. */ }
    setReady(true);
    const connectivity = () => setOffline(!navigator.onLine);
    connectivity();
    window.addEventListener("online", connectivity);
    window.addEventListener("offline", connectivity);
    return () => {
      active.current?.abort();
      active.current = null;
      window.removeEventListener("online", connectivity);
      window.removeEventListener("offline", connectivity);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const snapshot = loading ? [...messages, {role: "assistant", state: "stopped", content: partial}] : messages;
    try {
      if (snapshot.length) sessionStorage.setItem(storageKey, JSON.stringify(snapshot.slice(-80)));
      else sessionStorage.removeItem(storageKey);
    } catch { /* Chat remains usable without storage. */ }
  }, [ready, loading, messages, partial]);

  useEffect(() => {
    const draft = searchParams.get("draft") || searchParams.get("q");
    if (ready && draft && !sentInitial.current) {
      sentInitial.current = true;
      setInput(draft.slice(0, 500));
    }
  }, [ready, searchParams]);

  // The browser resumes a reserved turn, even after a reload. No open
  // connection, repeated model calls or daily polling while it waits.
  useEffect(() => {
    if (!queued || !ready || offline || loading || seconds) return;
    const delay = Math.min(2147483000, Math.max(0, queued - Date.now() + 1000));
    const timer = setTimeout(() => void send("", true), delay);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queued, ready, offline, loading, seconds]);

  const waiting = loading && !partial;
  useEffect(() => {
    if (!waiting) return;
    const start = Date.now();
    const timer = window.setInterval(() => setElapsed(Date.now() - start), 250);
    return () => clearInterval(timer);
  }, [waiting]);

  useEffect(() => {
    const transcript = scrollRef.current;
    if (!transcript) return;
    if (!messages.length && status?.remaining !== 0) {
      transcript.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    transcript.scrollTo({
      top: transcript.scrollHeight,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }, [messages, loading, status?.remaining]);

  async function send(text: string, resume = false) {
    const trimmed = text.trim();
    if (!status?.token || unavailable || active.current || seconds || (!resume && (!trimmed || exhausted || queued || status?.remaining === 0))) return;
    if (!navigator.onLine) { setInput(trimmed); setOffline(true); return; }
    const controller = new AbortController();
    active.current = controller;
    fragment.current = "";
    setElapsed(0);
    setRateLimited(false);
    if (!resume) track("agent_question_submitted");
    countdown(20);
    if (resume) setQueued(0);
    setError(null);
    setInput("");

    const next: Msg[] = resume ? messages : [...messages, { role: "user", content: trimmed }];
    setMessages(next);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json", Accept: "application/x-ndjson, application/json" },
        body: JSON.stringify({ token: status?.token, website: trap.current?.value ?? "", resume, messages: next.slice(-40).map(({ role, content }) => ({ role, content })) }),
      });
      let data;
      if (res.ok && res.body && res.headers.get("content-type")?.includes("application/x-ndjson")) {
        for await (const line of responseLines(res.body)) {
          if (!line) continue;
          const event = JSON.parse(line);
          controller.signal.throwIfAborted();
          if (event.error) throw new Error("Interrupted response");
          if (event.reset) fragment.current = "";
          if (typeof event.delta === "string") fragment.current += event.delta;
          setPartial(fragment.current);
          if (event.result) data = event.result;
        }
        if (!data) throw new Error("Incomplete answer");
      } else {
        data = await res.json();
      }
      controller.signal.throwIfAborted();
      if (data.quota) {
        setStatus(s => s ? { ...s, ...data.quota } : s);
        if (data.quota.readyAt) setQueued(data.quota.readyAt);
        if (data.quota.cooldown && !res.ok) countdown(data.quota.cooldown);
      }
      if (res.ok && !resume && status?.billing === false) measure("ask");
      if (res.status === 202) {
        setMessages(messages);
        return;
      }
      if (res.status === 402 || data.code === "quota_exhausted") {
        // Out of free questions — drop the unsent turn and show the panel.
        setMessages(messages);
        setInput(trimmed);
        setExhausted(true);
        setStatus(s => ({
          ...s, enabled: true, pass: false, remaining: 0,
          limit: data.quota?.limit ?? s?.limit ?? null,
          checkoutUrl: data.checkoutUrl ?? s?.checkoutUrl ?? null,
        }));
      } else if (!res.ok) {
        setMessages(messages);
        setInput(trimmed);
        if (["session_token", "configuration", "store"].includes(data.code)) {
          setUnavailable(true);
          return;
        }
        setRateLimited(res.status === 429);
        setError(res.status === 429 && !data?.error ? "Too many questions at once. Wait a moment, then send this question again." : data?.error ?? "The answer could not be loaded. Try sending your question again.");
      } else {
        if (typeof data.content !== "string" || !data.content.trim()) throw new Error("Incomplete answer");
        const state: AnswerState = data.grounding === "failed" ? "citation-failed"
          : data.grounding === "empty" || data.grounding === "unsearched" ? "no-grounding"
          : !data.citesRecord || data.citations?.some((c: Citation) => !c.resolved) ? "citation-failed" : "complete";
        track("agent_answer_received");
        const history: Msg[] = resume && data.question ? [...next, { role: "user", content: data.question }] : next;
        setMessages([...history, {
          role: "assistant", content: data.content, proof: data.proof, state, searches: data.searches,
          citations: data.citations, weakest: data.weakest,
        }]);

      }
    } catch {
      if (active.current !== controller) return;
      if (controller.signal.aborted || fragment.current) {
        setMessages([...next, { role: "assistant", content: fragment.current, state: "stopped" }]);
      } else {
        setMessages(messages);
      }
      if (!controller.signal.aborted) {
        setInput(trimmed);
        setError("The answer was interrupted. Check your connection and send the question again.");
      }
    } finally {
      if (active.current === controller) {
        active.current = null;
        setPartial("");
        setLoading(false);
      }
    }
  }

  function clearTranscript() {
    active.current?.abort();
    active.current = null;
    setLoading(false);
    setPartial("");
    setMessages([]);
    setRateLimited(false);
    setError(null);
    setInput("");
    const url = new URL(window.location.href);
    if (url.searchParams.has("q") || url.searchParams.has("draft")) {
      url.searchParams.delete("draft");
      url.searchParams.delete("q");
      window.history.replaceState(window.history.state, "", url);
    }
  }

  const empty = messages.length === 0;
  const metered = Boolean(status?.enabled && !status.pass);

  function onRedeemed() {
    setExhausted(false);
    setStatus((s) => (s ? { ...s, pass: true, remaining: null } : s));
  }

  const markdown = (citations?: Citation[]) => ({
    ...MD,
    a: (props: ComponentProps<"a">) => {
      const href = props.href ?? "";
      const origin = "https://peptidehormone.com";
      const url = URL.canParse(href, origin) ? new URL(href, origin) : null;
      if (url && vendorHosts.some(host => url.hostname === host || url.hostname.endsWith("." + host))) {
        return <>{props.children}</>;
      }
      const citation = citations?.find(c => c.url === href);
      return <>{MD.a(props)}{citation && !citation.resolved && <small> (unresolved)</small>}</>;
    },
  });
  const last = messages.at(-1);
  const state = offline ? "offline" : loading ? (partial ? "streaming" : "composing")
    : exhausted ? "quota-exhausted" : rateLimited ? "rate-limited" : error ? "error"
    : last?.state ?? "idle";

  return (
    <div data-agent-state={state} className="flex h-[calc(100dvh-4rem)] flex-col">
      {/* Transcript */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-3xl px-6 py-10">
          {empty && !loading ? (
            <div className="pt-6">
              <h1 className="font-display text-3xl font-semibold sm:text-4xl">
                Research agent
              </h1>
              <p className="mt-3 max-w-xl leading-6 text-secondary">
                Ask about a peptide, a receptor, or a study. Follow the linked sources to see what researchers measured.
              </p>
              <Link href="/insights/two-residues-apart"
                onClick={() => track("research_example_opened")}
                className="mt-4 block rounded-lg border border-ink/15 bg-panel p-4 hover:border-accent">
                <span className="block text-xs font-medium text-secondary">Read a worked example</span>
                <span className="mt-1 block font-medium text-accent underline">Why do oxytocin and vasopressin act differently?</span>
                <span className="mt-1 block text-sm text-secondary">Two amino acids differ. See how the sequences relate to water balance and reproduction.</span>
              </Link>
              <h2 className="mt-6 text-sm font-medium">Ask a starting question</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-secondary">
                Each prompt names a measurement or a record. Open the linked monograph first if you want the catalog wording.
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {RESEARCH_PROMPTS.map((prompt) => (
                  <div key={prompt.question} className="rounded-xl border border-ink/10 bg-panel/40 p-4">
                    <button
                      type="button"
                      onClick={() => setInput(prompt.question)}
                      className="w-full text-left text-sm leading-6 text-ink/75 transition-colors hover:text-ink"
                    >
                      {prompt.question}
                    </button>
                    {prompt.monograph && (
                      <Link href={prompt.monograph.href} className="mt-2 inline-block text-sm text-accent underline">
                        {prompt.monograph.label}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
              <p className="mt-8 text-xs leading-5 text-secondary">
                Check the answer against its citations.{" "}
                <Link href="/insights/mechanism-is-not-proof#what-did-the-experiment-measure" className="text-accent underline">See what each experiment measured</Link>
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {messages.map((m, i) =>
                m.role === "user" ? (
                  <div key={i} className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-br-md bg-accent/15 px-4 py-3 text-[15px] leading-7 text-ink/90">
                      {m.content}
                    </div>
                  </div>
                ) : (
                  <div key={i} className="prose-agent min-w-0 break-words text-[15px] leading-7 text-ink/80">
                    {m.state === "no-grounding" && <div className="rounded-xl border border-ink/20 bg-panel p-4">
                      <h2 className="font-semibold">No grounding found</h2>
                      <p>Try a specific molecule, registry identifier, or study title.</p>
                      <Link href="/catalog" className="text-accent underline">Find a molecule in the catalog</Link>
                      {m.searches?.length ? <ul>{m.searches.map((q, n) => <li key={n}>{q.source} · {q.query} · {q.outcome}</li>)}</ul> : <p>No source search ran.</p>}
                    </div>}
                    {m.state === "citation-failed" && <p className="font-semibold">Citation verification incomplete</p>}
                    <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdown(m.citations)}>
                      {m.content}
                    </ReactMarkdown>
                    {m.state === "stopped" && <p className="figure-note">Answer stopped.</p>}
                    {m.state === "citation-failed" && !m.citations?.length && <p>No retrieved record was cited. Try a study identifier.</p>}
                    {Boolean(m.citations?.length) && <div className="mt-3">
                      <h3 className="font-semibold">Cited sources</h3>
                      <ol className="list-inside list-decimal">{m.citations?.map(c =>
                        <li key={c.url}>{markdown().a({ href: c.url, children: c.url })} · {c.resolved ? "Retrieved" : "Unresolved"}</li>)}</ol>
                    </div>}
                    {m.proof && <ShareAnswer content={m.content} proof={m.proof} />}
                    <p className="figure-note mt-3">Weakest cited source tier · {m.weakest ? TIERS[m.weakest]?.label ?? "Unknown" : "Unknown"}</p>
                  </div>
                ),
              )}
              {partial && <div className="whitespace-pre-wrap text-[15px] leading-7" aria-busy="true">{partial}</div>}
              {loading && (
                <div role="status" className="flex items-center gap-2 text-sm text-secondary">
                  <span aria-hidden="true" className="h-2 w-12 motion-safe:animate-pulse rounded-full bg-accent" />
                  {partial ? "Receiving answer…" : elapsed >= 1500 ? `Still working · ${Math.floor(elapsed / 1000)}s elapsed` : "Researching — checking sources…"}
                </div>
              )}

            </div>
          )}
          {offline && <p role="status">You’re offline. Reconnect to send your question.</p>}
          {error && <p role="alert" className="mt-3 rounded-xl border border-accent-rose p-4 text-sm text-accent-rose">{error}</p>}
          {!queued && status && (exhausted || (metered && status.remaining === 0)) && (
            <PassPanel status={status} onRedeemed={onRedeemed} className="mt-8" />
          )}
        </div>
      </div>

      {/* Composer */}
      <div className="border-t border-ink/[0.06] bg-surface/80 backdrop-blur">
        {!empty && <div className="mx-auto flex max-w-3xl justify-end px-6">
          <button type="button" onClick={clearTranscript} className="min-h-11 text-sm text-secondary underline">Clear transcript</button>
        </div>}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send(input);
          }}
          className="mx-auto flex w-full max-w-3xl items-end gap-3 px-6 py-4"
        >
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden ref={trap} />
          <textarea
            maxLength={500}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void send(input);
              }
            }}
            aria-label="Research question"
            readOnly={loading}
            rows={1}
            placeholder="Ask a question…"
            className="max-h-40 min-h-[2.75rem] min-w-0 flex-1 resize-none rounded-xl border border-ink/15 bg-panel/40 px-4 py-3 text-[15px] text-ink placeholder:text-ink/35 focus:border-accent/60 focus:outline-none"
          />
          {loading ? <button type="button" onClick={() => active.current?.abort()} className="min-h-11 rounded-xl border border-ink/30 px-4">Stop</button> : <button
            type="submit"
            disabled={offline || !input.trim() || Boolean(!status?.token || unavailable || seconds || queued || exhausted || status?.remaining === 0)}
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-accent px-5 hover:brightness-110 font-medium text-surface-deep transition-opacity disabled:opacity-40"
          >
            {seconds ? `Ask (${seconds}s)` : "Ask"}
          </button>}
        </form>
        {unavailable && (
          <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-3 px-6 pb-3 text-sm text-secondary">
            <p role="status">The agent is temporarily unavailable. Your draft is still here.</p>
            <button type="button" className="min-h-11 text-accent underline" onClick={retrySession}>Retry connection</button>
          </div>
        )}
        {queued > 0 ? (
          <p role="status" className="mx-auto max-w-3xl px-6 pb-3 text-sm text-secondary">
            Your question is queued for {new Date(queued).toISOString().slice(0, 10)} UTC. Keep this tab open or return in this browser that day. The encrypted question and context expire at the end of that day.
          </p>
        ) : status?.busy && <p role="status" className="mx-auto max-w-3xl px-6 pb-2 text-sm text-secondary">The agent is busy, expect a short wait.</p>}
        {!unavailable && !queued && metered && status && typeof status.remaining === "number" && status.remaining > 0 && (
          <p className="mx-auto w-full max-w-3xl px-6 pb-3 text-xs leading-5 text-secondary">
            You have {status.remaining} {status.remaining === 1 ? "question" : "questions"} today.
          </p>
        )}
        {status?.enabled && status.pass && (
          <p className="mx-auto w-full max-w-3xl px-6 pb-3 text-xs leading-5 text-secondary">
            Research Pass active.
          </p>
        )}
      </div>
    </div>
  );
}

ResearchAgent.states = {
  ...controlStates('[data-agent-state] button[type="submit"]', '[data-agent-state="idle"]'),
  loading: '[data-agent-state="composing"], [data-agent-state="streaming"]',
  error: '[data-agent-state] [role="alert"]',
};

/**
 * Shown once the day's free questions are spent. Two ways forward, both
 * optional at the deploy level: a checkout link (Stripe Payment Link or
 * similar) and an access-code box that unlocks the pass cookie via /api/pass.
 */
function PassPanel({
  status,
  onRedeemed,
  className = "",
}: {
  status: PassStatus;
  onRedeemed: () => void;
  className?: string;
}) {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const [price, setPrice] = useState("");
  useEffect(() => {
    track("quota_hit");
    if (status.checkoutUrl === "/research/pass") {
      fetch("/api/pass/price").then(r => r.json()).then(data => setPrice(data.price || "")).catch(() => {});
    }
  }, [status.checkoutUrl]);

  async function redeem(e: FormEvent) {
    e.preventDefault();
    if (!code.trim() || busy) return;
    setBusy(true);
    setErr(null);
    try {
      const res = await fetch("/api/pass", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      if (res.ok) { track("code_redeemed"); onRedeemed(); }
      else setErr(data?.error ?? "That code isn't valid.");
    } catch {
      setErr("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (!status.billing && !status.checkoutUrl) {
    return <p role="status" className={className}>That&apos;s your {status.limit} for today. Back tomorrow.</p>;
  }
  return (
    <div className={`rounded-2xl border border-accent/30 bg-accent/[0.06] p-6 ${className}`}>
      <p className="text-xs font-medium uppercase tracking-wide text-accent/80">Research Pass</p>
      <h2 className="mt-2 font-display text-xl font-semibold text-ink">
        That&apos;s your {status.limit} for today. Back tomorrow.
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-6 text-ink/65">
        One payment covers a year of questions without a daily personal limit.
      </p>
      <p className="mt-2 min-h-6 font-semibold">{price && `${price} for one year`}</p>
      <details className="mt-2 text-sm leading-6">
        <summary className="cursor-pointer font-medium">Example cited answer</summary>
        <p>In the STEP 1 randomized trial, adults with overweight or obesity without diabetes lost more weight on semaglutide than on placebo. Both groups received lifestyle support. <a className="underline" href="https://pubmed.ncbi.nlm.nih.gov/33567185/">Wilding et al., NEJM, 2021</a> · Human trial</p>
      </details>
      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start">
        {status.checkoutUrl && (
          <a
            href={status.checkoutUrl}
            className="inline-flex h-11 items-center justify-center rounded-xl bg-accent px-5 font-medium text-surface-deep"
          >
            Research Pass
          </a>
        )}
        <form data-pass-code aria-busy={busy} onSubmit={redeem} className="flex min-w-0 flex-1 items-center gap-2">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Have a code? Enter it here"
            aria-label="Research Pass code"
            autoComplete="off"
            spellCheck={false}
            className="h-11 min-w-0 flex-1 rounded-xl border border-ink/15 bg-panel/40 px-4 text-sm text-ink placeholder:text-ink/35 focus:border-accent/60 focus:outline-none"
          />
          <button
            type="submit"
            disabled={busy || !code.trim()}
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl border border-accent/50 px-4 text-sm font-medium text-accent transition-opacity disabled:opacity-40"
          >
            {busy ? "Checking code…" : "Redeem code"}
          </button>
        </form>
      </div>
      {err && <p data-pass-code-error role="alert" className="mt-3 text-sm text-red-700">{err}</p>}
    </div>
  );
}

/* Markdown renderers for the reference theme. */
const MD = {
  a: (props: ComponentProps<"a">) => (
    <a
      {...props}
      onClick={() => { if (/^https?:\/\//i.test(props.href ?? "")) track("research_source_opened"); }}
      target="_blank"
      rel="noopener noreferrer"
      className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent"
    />
  ),
  p: (props: ComponentProps<"p">) => <p {...props} className="mb-4 last:mb-0" />,
  ul: (props: ComponentProps<"ul">) => <ul {...props} className="mb-4 list-disc space-y-1 pl-5" />,
  ol: (props: ComponentProps<"ol">) => <ol {...props} className="mb-4 list-decimal space-y-1 pl-5" />,
  li: (props: ComponentProps<"li">) => <li {...props} className="leading-7" />,
  strong: (props: ComponentProps<"strong">) => <strong {...props} className="font-semibold text-ink" />,
  h1: (props: ComponentProps<"h1">) => <h2 {...props} className="mb-3 mt-6 font-display text-xl font-semibold text-ink" />,
  h2: (props: ComponentProps<"h2">) => <h2 {...props} className="mb-3 mt-6 font-display text-xl font-semibold text-ink" />,
  h3: (props: ComponentProps<"h3">) => <h3 {...props} className="mb-2 mt-5 font-display text-lg font-semibold text-ink" />,
  code: (props: ComponentProps<"code">) => (
    <code {...props} className="rounded bg-ink/10 px-1.5 py-0.5 font-mono text-[13px]" />
  ),
};

PassPanel.states = { ...controlStates("[data-pass-code] button", "[data-pass-code] input:placeholder-shown"), loading: "[data-pass-code][aria-busy=true]", error: "[data-pass-code-error]" };
