"use client";

import { controlStates } from "@/lib/interaction-states";
import Link from "next/link";
import { useState } from "react";

export default function PairPicker({ options, pairs, initial, currentPair }: {
  currentPair?: string;
  options: { slug: string; name: string }[];
  pairs: [string, string][];
  initial: [string, string];
}) {
  const [left, setLeft] = useState(initial[0]);
  const [right, setRight] = useState(initial[1]);
  const pair = pairs.find(p => p.includes(left) && p.includes(right));
  const current = pair && pair.join("-vs-") === currentPair;
  const href = pair ? `/compare/${pair.join("-vs-")}` : `/tools/compare?ids=${left},${right}`;
  const actionClass = "rounded-lg border border-accent bg-accent/10 px-4 py-2 text-center text-sm font-semibold text-accent";
  return <fieldset data-pair-picker data-pair-empty={options.length < 2 || undefined} disabled={options.length < 2} className="reference-card my-6 grid gap-3 bg-panel/40 p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
    <legend className="px-2 font-display text-lg font-semibold">Choose two molecules</legend>
    {(["First", "Second"] as const).map((label, i) => <label key={label} className="min-w-0 text-sm">
      {label} molecule
      <select className="mt-1 block w-full rounded-lg border border-ink/15 bg-surface p-2" value={i ? right : left}
        onChange={e => i ? setRight(e.target.value) : setLeft(e.target.value)}>
        {options.map(o => <option key={o.slug} value={o.slug} disabled={o.slug === (i ? left : right)}>{o.name}</option>)}
      </select>
    </label>)}
    {options.length < 2 ? <p>Two molecule records are needed. Browse the catalog for available profiles.</p>
      : current ? <a href="#molecular-comparison" className={actionClass}>Open comparison</a>
      : <Link href={href} className={actionClass}>{pair ? "Open comparison" : "Inspect side by side"}</Link>}
  </fieldset>;
}

PairPicker.states = controlStates("[data-pair-picker] select", "[data-pair-empty]");
