"use client";

import { dilution, molar, positive, significant } from "@/lib/bench";
import { Kicker } from "@/components/Kicker";
import { controlStates } from "@/lib/interaction-states";
import { useState } from "react";
import { ShareableToolControls } from "../ShareableToolControls";

export default function ConcentrationCalculator({ query, weights }: {
  query: Record<string, string | string[] | undefined>;
  weights: { slug: string; name: string; mw?: number; approx?: boolean }[];
}) {
  const read = (key: string, fallback: string) => typeof query[key] === "string" ? query[key] : fallback;
  const [fields, setFields] = useState(() => ({
    compound: read("compound",""), weight: read("weight",""),
    digits: /^[2-6]$/.test(read("digits","")) ? read("digits","") : "5",
    factor: read("factor","2"), steps: read("steps","3"),
    mass: read("mass", "1"), volume: read("volume", "2"), sample: read("sample", "100"),
    massUnit: read("massUnit", "mg") === "µg" ? "µg" : "mg",
    sampleUnit: read("sampleUnit", "µg") === "mg" ? "mg" : "µg",
  }));
  function update(key: keyof typeof fields, value: string) {
    const next = { ...fields, [key]: value };
    setFields(next);
    const url = new URL(window.location.href);
    for (const [name, v] of Object.entries(next)) url.searchParams.set(name, v);
    url.hash = "concentration";
    window.history.replaceState(window.history.state, "", url);
  }
  const mg = positive(fields.mass) / (fields.massUnit === "µg" ? 1000 : 1);
  const concentration = mg > 0 && positive(fields.volume) > 0 ? mg / positive(fields.volume) : NaN;
  const aliquot = positive(fields.sample) / (fields.sampleUnit === "µg" ? 1000 : 1) / concentration;
  const chosen = weights.find(w=>w.slug === fields.compound && w.mw);
  const weight = fields.compound ? chosen?.mw ?? NaN : positive(fields.weight);
  const amount = molar(mg, positive(fields.volume), weight);
  const series = dilution(concentration, positive(fields.factor), positive(fields.steps));
  const molarSeries = dilution(amount?.concentration ?? NaN, positive(fields.factor), positive(fields.steps));
  const sig = (v: number) => significant(v, Number(fields.digits));
  const snapshot = Number.isFinite(aliquot) && aliquot > 0 && series.length ? [
    `Concentration ${sig(concentration)} mg/mL. Sample volume ${sig(aliquot)} mL.`,
    ...(amount ? [`${chosen?.name ?? "Custom"} · ${chosen?.approx ? "≈" : ""}${weight} g/mol · ${sig(amount.amount)} µmol · ${sig(amount.concentration)} mM`] : []),
    `Serial dilution ×${fields.factor} · mg/mL by step: ${series.map(sig).join(", ")}`,
  ].join("\n") : "";
  const inputClass = "min-w-0 w-full rounded-xl border border-ink/15 bg-panel/40 px-3 py-2 text-ink";
  return <section data-concentration-empty={!snapshot || undefined} id="concentration" className="reference-card mb-12 scroll-mt-20 p-5 sm:p-7">
    <Kicker>Lab arithmetic</Kicker>
    <h2 className="font-display text-2xl font-semibold">Concentration &amp; unit conversion</h2>
    <p className="figure-note mt-2">Use the final solution volume after reconstitution. Convert mass to moles and calculate a serial dilution below.</p>
    <div className="my-5 grid gap-4 sm:grid-cols-3">
      {(["mass", "volume", "sample"] as const).map(key => {
        const unitKey = key === "mass" ? "massUnit" : "sampleUnit";
        const name = { mass: "Solute mass", volume: "Final volume (mL)", sample: "Target mass" }[key];
        return <div key={key}><label htmlFor={key} className="text-sm font-medium">{name}</label>
          <div className="mt-2 flex gap-1"><input id={key} type="number" min="0" step="any" inputMode="decimal" className={inputClass} value={fields[key]} onChange={e => update(key, e.target.value)} />
            {key !== "volume" && <select aria-label={name + " unit"} className="rounded-xl border border-ink/15 bg-surface" value={fields[unitKey]} onChange={e => update(unitKey, e.target.value)}><option>mg</option><option>µg</option></select>}
          </div></div>;
      })}
    </div>
    <output className="block rounded-xl bg-panel p-4 font-mono text-sm">
      Concentration · {sig(concentration)} mg/mL<br />Sample volume · {sig(aliquot)} mL
    </output>
    {aliquot > positive(fields.volume) && <p className="figure-note mt-2">The target exceeds the mass in this solution.</p>}
    {(!fields.mass || !fields.volume || !fields.sample) && <p>Enter mass, volume and target mass to calculate a sample.</p>}
    <fieldset className="my-5 grid min-w-0 gap-4 sm:grid-cols-2">
      <legend className="mb-3 font-display text-xl">Amount and molarity</legend>
      <label>Catalog molecular weight
        <select className={inputClass} value={fields.compound} onChange={e=>update("compound",e.target.value)}>
          <option value="">Enter a molar mass</option>
          {weights.map(w=><option key={w.slug} value={w.slug} disabled={!w.mw}>{w.name}{!w.mw && " · unavailable"}</option>)}
        </select>
      </label>
      <label>Molar mass (g/mol)
        <input className={inputClass} type="number" min="0" step="any" value={chosen?.mw ?? fields.weight} readOnly={!!chosen} onChange={e=>update("weight",e.target.value)} />
      </label>
    </fieldset>
    {chosen && <p className="figure-note"><a className="underline" href={"/hormones/"+chosen.slug}>{chosen.name}</a> · {chosen.approx ? "Rough catalog estimate. " : ""}Check the molecular form and salt before using this weight.</p>}
    {amount ? <output className="my-3 block rounded-xl bg-panel p-4 font-mono text-sm">
      {chosen?.approx && "Approximate · "}Amount · {sig(amount.amount)} µmol<br/>
      Molarity · {sig(amount.concentration)} mM
    </output> : <p className="figure-note">Enter a positive molar mass, solute mass and volume for molarity.</p>}
    <div className="my-5 grid gap-4 sm:grid-cols-3">
      <label>Dilution factor per step<input className={inputClass} type="number" step="any" value={fields.factor} onChange={e=>update("factor",e.target.value)} /></label>
      <label>Steps (1–12)<input className={inputClass} type="number" min="1" max="12" value={fields.steps} onChange={e=>update("steps",e.target.value)} /></label>
      <label>Significant figures<select className={inputClass} value={fields.digits} onChange={e=>update("digits",e.target.value)}>
        {[2,3,4,5,6].map(n=><option key={n}>{n}</option>)}
      </select></label>
    </div>
    {series.length ? <table className="w-full text-left text-sm tabular-nums">
      <caption className="mb-3 text-left font-medium">Serial dilution · concentration after each step</caption>
      <thead><tr><th scope="col">Step</th><th scope="col">mg/mL</th>{amount && <th scope="col">mM</th>}</tr></thead>
      <tbody>{series.map((v,i)=><tr key={i} className="border-t border-ink/15"><th scope="row" className="py-2">{i+1}</th><td>{sig(v)}</td>{amount && <td>{sig(molarSeries[i])}</td>}</tr>)}</tbody>
    </table> : <p role="alert">Use a positive stock concentration, a factor above one and 1–12 whole steps within numeric range.</p>}
    <details className="my-4 print:[&::details-content]:[content-visibility:visible] print:text-xs"><summary className="cursor-pointer text-accent">Calculation steps</summary>
      <p>Divide µg by 1,000 for mg. Divide mg by final mL for mg/mL. Divide the target mass in mg by this concentration for sample mL.</p>
      <p>Amount in µmol = mg × 1,000 ÷ molar mass in g/mol. Divide µmol by mL for mM. Divide the stock concentration by the factor raised to the step number. Rounding applies only to displayed results.</p>
    </details>
    <button type="button" className="text-accent underline print:hidden" onClick={()=>window.print()}>Print worksheet</button>
    <div className="mt-4 print:hidden"><ShareableToolControls anchor="concentration" dataText={snapshot} /></div>
    <a href="/insights/how-to-reconstitute-peptides#concentration" className="mt-4 inline-block text-sm text-accent underline">How mass and final volume determine concentration</a>
  </section>;
}

ConcentrationCalculator.states = controlStates("#concentration [data-share-controls] button", "[data-concentration-empty]");
