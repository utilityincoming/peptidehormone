"use client";

import { controlStates } from "@/lib/interaction-states";
import { useState, useSyncExternalStore, type ReactNode } from "react";

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

export function ProfileWashout({ minutes, unit, children }: {
  minutes: number; unit: "min" | "h" | "d"; children: ReactNode;
}) {
  const interactive = useSyncExternalStore(subscribe, clientReady, serverReady);
  const [step, setStep] = useState(1);
  const unitMinutes = { min: 1, h: 60, d: 1440 }[unit];
  const elapsed = (n: number) => Number((minutes * n / unitMinutes).toPrecision(3));
  const fraction = 2 ** -step;
  const value = `${elapsed(step)} ${unit} · ${Number((fraction * 100).toFixed(1))}% remaining`;
  return <div>
    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 gap-y-1 text-xs text-secondary">
      <div className="flex flex-col justify-between text-right"><span>100%</span><span>50%</span><span>0%</span></div>
      <div className="relative cursor-crosshair" onPointerMove={event => {
        if (event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        setStep(Math.max(0, Math.min(5, Math.round(20 * (event.clientX - box.left) / box.width) / 4)));
      }}>
        {children}
        <span aria-hidden className="pointer-events-none absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-2 ring-surface"
          style={{ left: `${step * 20}%`, top: `${(1 - fraction) * 100}%` }} />
      </div>
      <div className="col-start-2 flex justify-between"><span>0</span><span>Elapsed time</span><span>{elapsed(5)} {unit}</span></div>
    </div>
    <label className="mt-4 grid gap-2 text-sm">
      <span className="flex flex-wrap justify-between gap-x-3"><span>Elapsed half-lives</span><output className="font-mono">{value}</output></span>
      <input data-profile-washout disabled={!interactive} type="range" min="0" max="5" step="0.25" value={step} aria-label="Elapsed half-lives" aria-valuetext={value}
        onChange={event => setStep(Number(event.target.value))} className="w-full accent-accent" />
    </label>
  </div>;
}

ProfileWashout.states = controlStates("[data-profile-washout]", "[data-profile-washout-empty]");
