"use client";

import { figureRegistry } from "@/lib/figure-registry";
import { FigurePlate } from "@/components/figure/FigurePlate";
import { NEUTRAL_PAIR } from "@/lib/figure-palette";
import { track } from "@vercel/analytics";
import { controlStates } from "@/lib/interaction-states";
import { useEffect, useMemo, useState } from "react";
import { ShareableToolControls } from "@/components/ShareableToolControls";

type Unit = "min" | "h" | "d";
const UNIT_LABEL: Record<Unit, string> = { min: "minutes", h: "hours", d: "days" };
const LN2 = Math.LN2;
const AXIS_NUMBER = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

function axisNumber(value: number): string {
  return value > 0 && value < 0.1 ? value.toExponential(1) : AXIS_NUMBER.format(value);
}

function num(v: string): number {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : NaN;
}

function fmt(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return "—";
  if (Math.abs(n) >= 1e6) return n.toExponential(2);
  if (n !== 0 && Math.abs(n) < 0.01) return n.toExponential(1);
  return n.toLocaleString(undefined, { maximumFractionDigits: digits });
}

// Format a duration given in `unit` into a readable string, promoting units.
function dur(value: number, unit: Unit): string {
  if (!Number.isFinite(value)) return "—";
  const mins = unit === "min" ? value : unit === "h" ? value * 60 : value * 1440;
  if (mins < 90) return `${fmt(mins, 1)} min`;
  const hrs = mins / 60;
  if (hrs < 48) return `${fmt(hrs, 1)} h`;
  const days = hrs / 24;
  if (days < 21) return `${fmt(days, 1)} d`;
  return `${fmt(days / 7, 1)} wk`;
}

// A catalogued compound with its native half-life pre-resolved to value+unit.
export type CompoundPreset = {
  slug: string;
  label: string;
  value: string;
  unit: Unit;
  group: string;
  family: string;
  note: string;
  uncertain?: boolean;
};

const DEFAULT_INTERVAL: Record<Unit, string> = { min: "60", h: "24", d: "1" };

export default function HalfLifeCalculator({
  initialLogTime = false,
  initialHalfLife,
  initialUnit,
  initialInterval,
  initialDose,
  initialCompare,
  initialCompound,
  compounds = [],
}: {
  initialLogTime?: boolean;
  initialHalfLife?: string;
  initialUnit?: Unit;
  initialInterval?: string;
  initialDose?: string;
  initialCompare?: string;
  initialCompound?: string;
  compounds?: CompoundPreset[];
}) {
  const nextFigure = figureRegistry();
  const [slug, setSlug] = useState(initialCompound ?? "");
  const selected = compounds.find(c => c.slug === slug);
  const [logTime, setLogTime] = useState(initialLogTime);
  const [unit, setUnit] = useState<Unit>(initialUnit ?? "h");
  const [halfLife, setHalfLife] = useState(initialHalfLife ?? "6");
  const [compare, setCompare] = useState(initialCompare ?? "");
  const [dose, setDose] = useState(initialDose ?? "100");
  const [interval, setInterval] = useState(
    initialInterval ?? (initialUnit === "d" ? "1" : initialUnit === "min" ? "60" : "24"),
  );

  // Group the catalog compounds for the <optgroup> picker, preserving order.
  const compoundGroups = useMemo(() => {
    const groups: { group: string; items: CompoundPreset[] }[] = [];
    for (const c of compounds) {
      let g = groups.find((x) => x.group === c.group);
      if (!g) {
        g = { group: c.group, items: [] };
        groups.push(g);
      }
      g.items.push(c);
    }
    return groups;
  }, [compounds]);

  const loadCompound = (slug: string) => {
    const c = compounds.find((x) => x.slug === slug);
    if (!c) return;
    track("half_life_preset_selected", { molecule: c.slug });
    setSlug(c.slug);
    setCompare("");
    setUnit(c.unit);
    setHalfLife(c.value);
    setInterval(DEFAULT_INTERVAL[c.unit]);
  };

  const t12 = num(halfLife);
  const t12b = num(compare);
  const d = num(dose);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    for (const key of ["scale", "t12b", "molecule"]) params.delete(key);
    if (slug) params.set("molecule", slug);
    params.set("t12", halfLife);
    params.set("unit", unit);
    params.set("interval", interval);
    params.set("dose", dose);
    if (logTime) params.set("scale", "log");
    if (compare.trim()) params.set("t12b", compare.trim());
    window.history.replaceState(window.history.state, "", `?${params.toString()}${window.location.hash}`);
  }, [halfLife, unit, interval, dose, compare, logTime, slug]);
  const tau = num(interval);
  const ready = Number.isFinite(t12) && Number.isFinite(tau) && Number.isFinite(d) && (!compare.trim() || Number.isFinite(t12b));

  const k = LN2 / t12;

  // ── Single-dose duration of activity ──
  // fraction remaining = 0.5^(t / t½); time to fraction f = t½ · log2(1/f)
  const timeToFraction = (f: number) => t12 * Math.log2(1 / f);
  const durationRows = [
    { pct: "50%", t: timeToFraction(0.5) },
    { pct: "25%", t: timeToFraction(0.25) },
    { pct: "10%", t: timeToFraction(0.1) },
    { pct: "1% (≈ cleared)", t: timeToFraction(0.01) },
  ];

  // ── Repeated dosing → steady state ──
  const accumulation = 1 / -Math.expm1(-k * tau); // peak multiple vs one dose
  const fluctuation = Math.exp(k * tau); // peak / trough at steady state
  const timeToSteady = t12 * Math.log2(20); // ~95% of steady state (~4.3 × t½)
  const peakSS = d * accumulation;
  const troughSS = peakSS / fluctuation;

  // ── Concentration-vs-time simulation (superposition of doses) ──
  const chart = useMemo(() => {
    if (!ready) return null;
    const nDoses = 8;
    const washout = 5 * Math.max(t12, Number.isFinite(t12b) ? t12b : 0);
    const lastDose = (nDoses - 1) * tau;
    const T = lastDose + washout;
    if (!Number.isFinite(T)) return null;
    // The shifted logarithm includes time zero and is invariant to unit changes.
    const project = (u: number) => logTime ? Math.log1p(99 * u) / Math.log(100) : u;
    const inverse = (u: number) => logTime ? Math.expm1(u * Math.log(100)) / 99 : u;
    const positions: number[] = [];
    const single: number[] = [];
    const multi: number[] = [];
    const compared: number[] = [];
    const second = Number.isFinite(t12b);
    let peak = d;
    let secondPeak = d;
    let yMax = d;
    // Include both sides of each instantaneous dose at the same x coordinate.
    for (let j = 0; j < nDoses; j++) {
      for (let i = 0; i <= 64; i++) {
        const fraction = (i / 64) ** 2;
        const elapsed = fraction * (j === nDoses - 1 ? washout : tau);
        positions.push(project((j * tau + elapsed) / T));
        single.push(d * Math.pow(0.5, (j * tau + elapsed) / t12));
        multi.push(peak * Math.pow(0.5, elapsed / t12));
        compared.push(second ? secondPeak * Math.pow(0.5, elapsed / t12b) : 0);
      }
      yMax = Math.max(yMax, peak, second ? secondPeak : 0);
      peak = d + peak * Math.pow(0.5, tau / t12);
      if (second) secondPeak = d + secondPeak * Math.pow(0.5, tau / t12b);
    }
    if (!Number.isFinite(yMax)) return null;
    const W = 600;
    const H = 240;
    const upper = Math.min(Number.MAX_VALUE, yMax * 1.12);
    const x = (progress: number) => W * progress;
    const y = (value: number) => H * (1 - value / upper);
    const toPath = (values: number[]) =>
      values.map((value, i) => `${i === 0 ? "M" : "L"} ${x(positions[i]).toFixed(1)} ${y(value).toFixed(1)}`).join(" ");
    const doseMarks = Array.from({ length: nDoses }, (_, j) => x(project(j * tau / T)));
    const steadyPeak = Number.isFinite(peakSS) && peakSS <= upper ? y(peakSS) : null;
    return {
      W, H, multiPath: toPath(multi), singlePath: toPath(single),
      comparePath: second ? toPath(compared) : null,
      doseMarks, steadyPeak,
      amountTicks: [upper, upper / 2, 0],
      timeTicks: [0, T * inverse(0.5), T],
    };
  }, [ready, d, t12, t12b, tau, peakSS, logTime]);

  return (
    <div className="space-y-8">
      {/* Load a real compound's native half-life from the catalog */}
      {compoundGroups.length > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex max-w-full flex-col gap-2 text-sm text-ink/55 sm:flex-row sm:items-center">
            <span className="shrink-0">Load from catalog</span>
            <select
              value={slug}
              onChange={(e) => loadCompound(e.target.value)}
              className="min-w-0 max-w-full rounded-xl border border-ink/15 bg-panel/40 px-3 py-2 text-sm text-ink outline-none focus:border-accent/60"
            >
              <option value="" disabled>
                Choose a compound…
              </option>
              {compoundGroups.map((g) => (
                <optgroup key={g.group} label={g.group}>
                  {g.items.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <span className="text-xs text-ink/35">
            loads its reference half-life — then tune the interval below
          </span>
        </div>
      )}

      {/* Presets */}
      <div className="flex flex-wrap gap-2">
        {compounds.filter(c => ["semaglutide","tirzepatide","retatrutide","bpc-157","ss-31","oxytocin"].includes(c.slug)).map(c => (
          <button key={c.slug} type="button" onClick={() => loadCompound(c.slug)} aria-pressed={slug === c.slug}
            className="rounded-full border border-ink/15 bg-panel/40 px-3 py-2 text-sm hover:border-accent aria-pressed:border-accent aria-pressed:text-accent">
            {c.label}
          </button>
        ))}
      </div>
      {selected && <p id="catalog-result" tabIndex={-1} className="figure-note scroll-mt-24">
        <strong className="block text-ink">{selected.label}</strong>
        Catalog half-life · {selected.uncertain ? "Unknown · " : ""}{selected.note}{selected.note.endsWith(".") ? " " : ". "}
        {selected.value && Number.isFinite(t12) ? <>
          The model reaches 25% of a single dose after {dur(timeToFraction(0.25), unit)}.{" "}
          {chart && <><a className="text-accent underline" href="#modeled-curve">View the curve</a> ·{" "}</>}
        </> : <>Open the profile for the available evidence, or enter a half-life to explore a hypothetical curve.{" "}</>}
        <a className="text-accent underline" href={`/hormones/${selected.slug}`}>Molecule profile</a> ·{" "}
        <a className="text-accent underline" href={`/families/${selected.family}`}>Family hub</a>
      </p>}


      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Inputs */}
        <div className="space-y-5 rounded-2xl border border-ink/10 bg-surface p-6">
          <div>
            <span className="mb-1.5 block text-sm font-medium text-ink/70">Time unit</span>
            <div className="flex overflow-hidden rounded-xl border border-ink/15">
              {(["min", "h", "d"] as Unit[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  aria-pressed={unit === u}
                  onClick={() => {
                    const minutes = { min: 1, h: 60, d: 1440 };
                    const convert = (v: string) => v ? String(Number((Number(v) * (minutes[unit] / minutes[u])).toPrecision(12))) : "";
                    setHalfLife(convert(halfLife)); setCompare(convert(compare)); setInterval(convert(interval)); setUnit(u);
                  }}
                  className={`flex-1 px-3 py-2 text-sm transition-colors ${
                    unit === u ? "bg-accent/10 text-accent font-semibold" : "bg-panel/40 text-ink/50 hover:text-ink/80"
                  }`}
                >
                  {UNIT_LABEL[u]}
                </button>
              ))}
            </div>
          </div>
          <NumberField label={`Half-life (t½), in ${UNIT_LABEL[unit]}`} value={halfLife} onChange={value => { setSlug(""); setHalfLife(value); }} />
          <NumberField label={`Second half-life to overlay, in ${UNIT_LABEL[unit]} (optional)`} value={compare} onChange={setCompare} />
          <NumberField label="Dose (relative units)" value={dose} onChange={setDose} />
          <NumberField label={`Dosing interval, in ${UNIT_LABEL[unit]}`} value={interval} onChange={setInterval} />
          <label className="block text-sm text-secondary">Explore interval in half-lives
            <input data-half-life-slider aria-label="Interval in half-lives" aria-valuetext={Number.isFinite(tau / t12) ? `${fmt(Math.max(0.25, Math.min(8, tau / t12)))} half-lives` : undefined} type="range" min="0.25" max="8" step="0.25"
              disabled={!Number.isFinite(t12)} value={Number.isFinite(tau/t12) ? Math.max(0.25, Math.min(8,tau/t12)) : 1}
              onChange={e => setInterval(String(Number((Number(e.target.value) * t12).toPrecision(8))))}
              className="mt-2 block w-full accent-accent" />
          </label>
          <p className="text-xs leading-5 text-ink/40">
            A one-compartment, first-order model. &ldquo;Dose&rdquo; is relative —
            results scale with whatever amount you enter. Find a compound&rsquo;s
            half-life in the published literature.
          </p>
        </div>

        {/* Results */}
        <div className="space-y-5">
          <h2 className="sr-only">Calculator results</h2>
          {/* Single-dose duration */}
          <div className="rounded-2xl border border-ink/10 bg-panel/30 p-5">
            <h3 className="text-xs font-medium uppercase tracking-wide text-ink/45">
              Amount remaining after one dose
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4">
              {durationRows.map((r) => (
                <div key={r.pct}>
                  <div className="font-display text-lg font-semibold text-ink">{dur(r.t, unit)}</div>
                  <div className="text-xs text-ink/45">to {r.pct}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Steady state */}
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Accumulation" value={ready ? `${fmt(accumulation, 2)}×` : "—"} sub="peak vs a single dose" highlight />
            <Stat label="Peak : trough swing" value={ready ? `${fmt(fluctuation, 2)}×` : "—"} sub="fluctuation at steady state" />
            <Stat label="Time to steady state" value={dur(timeToSteady, unit)} sub="≈ 95% (4.3 × t½)" />
            <Stat label="Steady-state range" value={ready ? `${fmt(troughSS, 0)}–${fmt(peakSS, 0)}` : "—"} sub="trough → peak (your units)" />
          </div>
        </div>
      </div>

      <p data-half-life-empty={chart ? undefined : true} role="status" className="figure-note">{chart ? "" : ready
        ? "The model exceeds its numeric range. Reduce the dose or use a shorter time span."
        : "Enter a positive half-life, interval and dose. Leave the second half-life blank for a single curve."}</p>
      {/* Chart */}
      {chart && (
        <div id="modeled-curve" tabIndex={-1} className="scroll-mt-24">
        <FigurePlate n={nextFigure()} id="half-life-calculator" model label="Elimination" reference={logTime ? "Time · shifted log scale" : "Time · linear scale"} pair={NEUTRAL_PAIR}
          caption={<>
            Eight equal doses enter at the selected interval. After the eighth, the plot follows washout for five half-lives of the slower curve.
            Each dose enters one compartment immediately and decays with a constant half-life. The vertical axis uses relative units. Clinical response and individual dosing requirements are outside this model. <a href="/tools/half-life#model-assumptions">Model equations and assumptions</a>
          </>}
          credit={<>Computed in your browser from the half-life, dose and interval you entered. A one-compartment model, not measured data.</>}
          requiredTerms={["Time", "relative units"]}
          textVersion={<ul>
            <li>Modeled concentration over time. Time ({UNIT_LABEL[unit]}, {logTime ? "shifted log" : "linear"} scale) and amount in relative units.</li>
            <li>Half-life: {halfLife} {UNIT_LABEL[unit]}{compare.trim() ? `; second half-life ${compare} ${UNIT_LABEL[unit]}` : ""}.</li>
            <li>Dose {dose} every {interval} {UNIT_LABEL[unit]}.</li>
            {ready && <li>Steady-state range {fmt(troughSS, 0)}–{fmt(peakSS, 0)}, reached in about {dur(timeToSteady, unit)}; accumulation {fmt(accumulation, 2)}×.</li>}
            {durationRows.map((r) => <li key={r.pct}>Down to {r.pct}: {dur(r.t, unit)}.</li>)}
          </ul>}>
          <h3 className="font-display text-lg font-semibold">Modeled concentration over time</h3>
          <label className="figure-note mt-2 flex items-center gap-2">Time scale
            <select className="rounded border bg-surface p-1" value={logTime ? "log" : "linear"} onChange={e => setLogTime(e.target.value === "log")}>
              <option value="linear">Linear</option><option value="log">Logarithmic (shifted to include zero)</option>
            </select>
          </label>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-secondary">
            <li className="flex items-center gap-2">
              <Swatch /> Repeated doses
            </li>
            <li className="flex items-center gap-2">
              <Swatch dash="5 4" thin /> Single dose
            </li>
            {chart.comparePath && (
              <li className="flex items-center gap-2">
                <Swatch dash="6 2.2 1.4 2.2" /> Repeated doses, second half-life
              </li>
            )}
            {chart.steadyPeak !== null && (
              <li className="flex items-center gap-2">
                <Swatch dash="2 4" thin /> Steady-state peak
              </li>
            )}
          </ul>

          <div className="mt-5 rounded-lg border border-ink/10 bg-panel/55 px-3 py-4 sm:px-4">
            <p className="mb-3 text-xs font-medium text-secondary">Concentration (your units)</p>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 text-xs tabular-nums text-secondary sm:gap-x-3">
              <div className="flex flex-col justify-between text-right" aria-hidden>
                {chart.amountTicks.map((value, index) => <span key={index}>{axisNumber(value)}</span>)}
              </div>
              <svg
                id="half-life-chart"
                viewBox={`0 0 ${chart.W} ${chart.H}`}
                preserveAspectRatio="none"
                className="h-44 w-full overflow-visible sm:h-64"
                role="img"
                aria-label={`Modeled concentration on a ${logTime ? "shifted logarithmic" : "linear"} time axis for repeated and single doses over ${axisNumber(chart.timeTicks[2])} ${UNIT_LABEL[unit]}. Concentration scale runs from 0 to ${axisNumber(chart.amountTicks[0])} in your units.`}
              >
                {[0, chart.H / 2, chart.H].map((y) => (
                  <line key={y} x1="0" y1={y} x2={chart.W} y2={y} stroke="currentColor" strokeOpacity=".22" />
                ))}
                {chart.doseMarks.map((x, index) => (
                  <line key={index} x1={x} x2={x} y1="0" y2={chart.H} stroke="currentColor" strokeOpacity=".1" />
                ))}
                {chart.steadyPeak !== null && (
                  <line x1="0" x2={chart.W} y1={chart.steadyPeak} y2={chart.steadyPeak}
                    stroke="var(--accent)" strokeDasharray="2 4" strokeOpacity=".55" vectorEffect="non-scaling-stroke" />
                )}
                <path d={`${chart.multiPath} L${chart.W} ${chart.H} L0 ${chart.H} Z`} fill="var(--accent)" fillOpacity=".07" />
                <path d={chart.singlePath} fill="none" stroke="var(--accent-teal)" strokeWidth="var(--stroke-fine)"
                  strokeDasharray="5 4" vectorEffect="non-scaling-stroke" />
                <path d={chart.multiPath} fill="none" stroke="var(--accent)" strokeWidth="var(--plot-stroke)"
                  strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                {chart.comparePath && (
                  <path d={chart.comparePath} fill="none" stroke="var(--accent-rose)" strokeWidth="var(--plot-stroke)"
                    strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                )}
              </svg>
              <div className="col-start-2 mt-2 grid grid-cols-3 [&>:last-child]:text-right [&>:nth-child(2)]:text-center" aria-hidden>
                {chart.timeTicks.map((value, index) => <span key={index}>{axisNumber(value)}</span>)}
              </div>
              <p className="col-start-2 mt-2 text-center font-medium">Time ({UNIT_LABEL[unit]})</p>
            </div>
          </div>
          <div className="mt-4">
            <ShareableToolControls
              chartId="half-life-chart"
              dataText={[
                `time scale ${logTime ? "shifted logarithmic" : "linear"}`,
                `half-life ${halfLife} ${unit}`,
                compare.trim() ? `compare ${compare} ${unit}` : "",
                `dose ${dose}`,
                `interval ${interval} ${unit}`,
                ...durationRows.map((r) => `to ${r.pct}: ${dur(r.t, unit)}`),
              ].filter(Boolean).join("\n")}
            />
          </div>
        </FigurePlate>
        </div>
      )}
    </div>
  );
}

/** Legend key drawn with the plot's own stroke pattern: inside a plate every
 *  series shares the family receptor ink, so the pattern is the key. */
function Swatch({ dash, thin }: { dash?: string; thin?: boolean }) {
  return <svg aria-hidden width="22" height="6" className="shrink-0"><line x1="1" x2="21" y1="3" y2="3" stroke="var(--accent)" strokeWidth={thin ? 1.5 : 2.5} strokeDasharray={dash} /></svg>;
}

function NumberField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink/70">{label}</span>
      <input
        type="number"
        inputMode="decimal"
        min="0"
        aria-invalid={value !== "" && !Number.isFinite(num(value))}
        step="any"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-ink/15 bg-panel/40 px-3.5 py-2.5 text-[15px] text-ink outline-none focus:border-accent/60 "
      />
    </label>
  );
}

function Stat({ label, value, sub, highlight }: { label: string; value: string; sub: string; highlight?: boolean }) {
  return (
    <div className={`rounded-2xl border p-5 ${highlight ? "border-accent/40 bg-accent/[0.07]" : "border-ink/10 bg-panel/30"}`}>
      <div className="text-xs font-medium uppercase tracking-wide text-ink/45">{label}</div>
      <div className={`mt-1 wrap-anywhere font-display text-2xl font-semibold ${highlight ? "text-accent" : "text-ink"}`}>{value}</div>
      <div className="mt-1 text-xs text-ink/45">{sub}</div>
    </div>
  );
}

HalfLifeCalculator.states = controlStates("[data-half-life-slider]", "[data-half-life-empty]");
