"use client";

import { Kicker } from "@/components/Kicker";
import { controlStates } from "@/lib/interaction-states";
import { useState } from "react";
import { ShareableToolControls } from "../ShareableToolControls";

export default function ConcentrationCalculator({ query }: { query: Record<string, string | string[] | undefined> }) {
  const read = (key: string, fallback: string) => typeof query[key] === "string" ? query[key] : fallback;
  const [fields, setFields] = useState(() => ({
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
  const mg = Number(fields.mass) / (fields.massUnit === "µg" ? 1000 : 1);
  const concentration = mg > 0 && Number(fields.volume) > 0 ? mg / Number(fields.volume) : NaN;
  const aliquot = Number(fields.sample) / (fields.sampleUnit === "µg" ? 1000 : 1) / concentration;
  const format = (v: number) => Number.isFinite(v) && v > 0 ? String(Number(v.toPrecision(5))) : "—";
  const inputClass = "w-full rounded-xl border border-ink/15 bg-panel/40 px-3 py-2 text-ink";
  return <section data-concentration-empty={!fields.mass || !fields.volume || !fields.sample || undefined} id="concentration" className="reference-card mb-12 scroll-mt-20 p-5 sm:p-7">
    <Kicker>Lab arithmetic</Kicker>
    <h2 className="font-display text-2xl font-semibold">Concentration &amp; unit conversion</h2>
    <p className="figure-note mt-2">Use the final solution volume after reconstitution. Enter a target mass to calculate its sample volume.</p>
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
      Concentration · {format(concentration)} mg/mL<br />Sample volume · {format(aliquot)} mL
    </output>
    {aliquot > Number(fields.volume) && <p className="figure-note mt-2">The target exceeds the mass in this solution.</p>}
    {(!fields.mass || !fields.volume || !fields.sample) && <p>Enter mass, volume and target mass to calculate a sample.</p>}
    <div className="mt-4"><ShareableToolControls anchor="concentration" dataText={!(aliquot > 0 && Number.isFinite(aliquot)) ? "" : `Concentration ${format(concentration)} mg/mL. Sample volume ${format(aliquot)} mL.`} /></div>
    <a href="/insights/how-to-reconstitute-peptides" className="mt-4 inline-block text-sm text-accent underline">Read the concentration and reconstitution guide</a>
  </section>;
}

ConcentrationCalculator.states = controlStates("#concentration [data-share-controls] button", "[data-concentration-empty]");
