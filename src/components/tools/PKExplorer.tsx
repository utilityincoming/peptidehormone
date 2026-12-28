"use client";

import { controlStates } from "@/lib/interaction-states";
import { useState } from "react";
import type { PKRow } from "@/lib/pk-explorer";
import { ShareableToolControls } from "../ShareableToolControls";

const decades = [1,10,100,1000,10000,100000];
function scale(n: number) { return 2 + Math.log10(n) * 19.2; }
function Duration({ times }: { times: number[] }) {
  if (!times.length) return null;
  const [a,b] = times.map(scale);
  return <svg aria-hidden="true" width="100%" height="18" className="text-accent">
    <line x1="2%" x2="98%" y1="9" y2="9" stroke="currentColor" opacity=".35" />
    {decades.map(n => <line key={n} x1={scale(n)+"%"} x2={scale(n)+"%"} y1="5" y2="13" stroke="currentColor" />)}
    <line x1={a+"%"} x2={b+"%"} y1="9" y2="9" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    <circle cx={a+"%"} cy="9" r="3" fill="currentColor" />
  </svg>;
}

function MinuteScale() {
  return <div className="flex justify-between font-mono text-xs">
    {["1","10","100","1k","10k","100k"].map(t=><span key={t}>{t}</span>)}
  </div>;
}

const filters = { basis: "Evidence basis", species: "Source species", route: "Route" };
const keys = Object.keys(filters) as (keyof typeof filters)[];
const sorts = ["Name","Shortest first","Longest first"];
const field = "block mt-1 min-h-11 w-full rounded-md border border-ink/20 bg-surface px-2 text-ink";
export function PKExplorer({ rows, query, version }: {
  rows: PKRow[]; query: Record<string,string|string[]|undefined>; version: string;
}) {
  const options = (key: keyof typeof filters) => [...new Set(rows.map(row => row[key]))].sort();
  const read = (key: string, values: string[]) => values.find(v => v === query[key]) ?? "";
  const [state,setState] = useState(() => ({
    route: read("route",options("route")), basis: read("basis",options("basis")),
    species: read("species",options("species")), order: read("order",sorts) || sorts[0],
    picks: rows.filter(r => typeof query.picks === "string" && query.picks.split(",").includes(r.slug)).map(r => r.slug),
  }));
  function change(update: Partial<typeof state>) {
    const next = {...state,...update};
    setState(next);
    const url = new URL(location.href);
    for (const [key,val] of Object.entries(next)) {
      if (String(val)) url.searchParams.set(key,String(val));
      else url.searchParams.delete(key);
    }
    url.hash = "pk";
    history.replaceState(history.state,"",url);
  }
  const visible = rows.filter(r => keys.every(k => !state[k] || r[k] === state[k]) &&
    (!state.picks.length || state.picks.includes(r.slug))).sort((a,b) => {
    const name = a.name.localeCompare(b.name,"en");
    if (state.order === sorts[0]) return name;
    if (!a.times.length || !b.times.length) return b.times.length - a.times.length || name;
    return (a.times[0]-b.times[0]) * (state.order === sorts[1] ? 1 : -1) || name;
  });
  return <section id="pk" aria-labelledby="pk-title" className="mt-14 scroll-mt-24 border-t border-ink/20 pt-8">
    <h2 id="pk-title" className="font-display text-3xl">Half-life explorer</h2>
    <p className="mt-3 max-w-3xl">Compare reported forms before using the model. Sort by the lower endpoint. A dot marks one value and a line spans a range. Separate formulations and qualitative estimates stay off the scale.</p>
    <p className="figure-note mt-2">Species and route describe the source context. An animal study does not establish a human half-life. Catalog estimates lack a dedicated PK citation here.</p>
    <details className="mt-2 max-w-prose text-sm">
      <summary className="cursor-pointer py-2 font-medium text-accent">How to read the log scale</summary>
      Each tick is ten times the previous duration. The distance from 10 to 100 minutes equals the distance from 100 to 1,000 minutes. “1k” means 1,000 minutes.
    </details>
    <div className="my-5 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
      {keys.map(k => <label key={k}>{filters[k]}<select className={field} value={state[k]} onChange={e=>change({[k]:e.target.value})}>
        <option value="">All</option>{options(k).map(v=><option key={v}>{v}</option>)}
      </select></label>)}
      <label>Sort records<select className={field} value={state.order} onChange={e=>change({order:e.target.value})}>
        {sorts.map(v=><option key={v}>{v}</option>)}
      </select></label>
    </div>
    <label className="block max-w-md text-sm">Compare selected molecules
      <select id="pk-picker" disabled={state.picks.length === rows.length} className={field} value="" onChange={e=>change({picks:[...state.picks,e.target.value]})}>
        <option disabled value="">Add a molecule</option>
        {rows.filter(r=>!state.picks.includes(r.slug)).map(r=><option key={r.slug} value={r.slug}>{r.name}</option>)}
      </select>
    </label>
    <div className="my-3 flex flex-wrap items-center gap-3 text-sm">
      {rows.filter(r=>state.picks.includes(r.slug)).map(r=><button key={r.slug} aria-label={"Remove "+r.name} className="rounded-full bg-panel px-3 py-2" onClick={()=>change({picks:state.picks.filter(s=>s!==r.slug)})}>{r.name} ×</button>)}
      <button className="underline" onClick={()=>change({basis:"",species:"",route:"",order:sorts[0],picks:[]})}>Reset explorer</button>
      <a className="text-accent underline" download href="/data/half-lives.csv">Full CSV · {version}</a>
    </div>
    <ShareableToolControls anchor="pk" dataText={visible.map(r=>[r.name,r.value,r.basis,r.note,...r.sources.map(s=>s.url)].join(" · ")).join("\n")} />
    <p data-pk-empty={!visible.length || undefined} role="status" className="my-3 font-mono text-sm">{visible.length} of {rows.length} records{!visible.length && " · Clear filters or remove a selection."}</p>
    <div className="max-h-[32rem] overflow-auto rounded-lg border border-ink/20" tabIndex={0} role="region" aria-label="Half-life evidence">
      <table className="w-full max-md:block md:min-w-[44rem] text-left text-sm">
        <thead className="max-md:sr-only md:sticky md:top-0 bg-panel"><tr>
          <th scope="col" className="p-3">Molecule</th>
          <th scope="col" className="w-[36%] p-3">Half-life · log minutes<MinuteScale /></th>
          <th scope="col" className="p-3">Evidence and context</th>
        </tr></thead>
        <tbody className="max-md:block">{visible.map(r=><tr key={r.slug} className="border-t border-ink/15 align-top max-md:grid max-md:grid-cols-1 max-md:gap-2 max-md:p-4 max-md:[overflow-wrap:anywhere]">
          <th scope="row" className="md:p-3 max-md:font-display max-md:text-xl"><a className="text-accent underline" href={"/hormones/"+r.slug}>{r.name}</a></th>
          <td className="md:p-3">
            {r.abbr && <span className="mr-3 font-mono text-sm text-secondary md:hidden">{r.abbr}</span>}
            <span className="font-medium tabular-nums max-md:text-xl">{r.value}</span>
            {r.times.length > 0 && <div className="mt-2 text-xs md:hidden">Half-life · log minutes<MinuteScale /></div>}
            <Duration times={r.times}/>
          </td>
          <td className="md:p-3"><strong className={`inline-block rounded border px-2 py-0.5 text-xs font-medium ${r.basis.toLowerCase().includes("estimate") || r.basis === "Unavailable" ? "border-dashed border-current text-secondary" : "border-current text-accent"}`}>{r.basis}</strong>
            <span className="my-1 block">{r.species} · {r.route}</span>
            {r.limit && <p className="mb-1 text-secondary">{r.limit}</p>}
            {r.sources.map(s=><a className="block min-h-7 text-accent underline max-md:py-2" href={s.url} key={s.url}>{s.label}</a>)}
            {r.note && <details><summary className="min-h-7 cursor-pointer max-md:py-2">Study context</summary>{r.note}</details>}
            {!state.picks.length && <button type="button" className="min-h-11 font-medium text-accent underline md:hidden"
              onClick={() => {
                change({picks:[r.slug]});
                document.getElementById("pk-picker")?.focus();
              }}>Compare {r.name} with…</button>}
          </td>
        </tr>)}</tbody>
      </table>
    </div>
  </section>;
}

PKExplorer.states = controlStates("#pk-picker", "[data-pk-empty]");
