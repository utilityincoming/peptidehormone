import { InstrumentHeader } from "@/components/InstrumentHeader";
import { Kicker } from "@/components/Kicker";
import { halfLifeForLink, type Hormone } from "@/lib/hormones";

import { ProfileWashout } from "../ProfileWashout";

export function HalfLifeOverlay({ hormones }: { hormones: Hormone[] }) {
  const end = Math.max(...hormones.map(h => h.halfLifeMin ?? 0)) * 5;
  const time = halfLifeForLink(end);
  const single = hormones.length === 1 ? hormones[0] : undefined;
  const plot = <svg className="h-40 w-full rounded border border-ink/15 bg-panel/40" role="img" aria-label="Modeled fraction remaining on a shared linear time axis" viewBox="0 0 500 100" preserveAspectRatio="none">
        {single && <path d="M100 0V100" stroke="currentColor" opacity=".35" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />}
        <path d="M0 50H500" stroke="currentColor" opacity=".2" />
        {hormones.map((h,i) => {
          const half = h.halfLifeMin;
          if (!half) return null;
          const segments = single ? 64 : 240;
          const points = Array.from({length: segments + 1}, (_,j) => {
            const progress = j / segments;
            const t = end * (single ? progress : progress ** 3);
            return `${j ? "L" : "M"}${500*t/end},${100*(1-2**(-t/half))}`;
          });
          return <path key={h.slug} d={points.join(" ")} fill="none" stroke={i ? "var(--accent-teal)" : "var(--accent)"} strokeDasharray={i ? "6 4" : undefined} strokeWidth="var(--plot-stroke)" vectorEffect="non-scaling-stroke" />;
        })}
      </svg>;
  if (single?.halfLifeMin) return <figure className="scientific-frame mt-4">
      <InstrumentHeader model label="Elimination" reference={`Time (${time.unit}) · remaining (%)`} />
    <h3 className="font-display text-lg font-semibold">Single-dose elimination</h3>
    <p className="figure-note mb-4">{single.halfLife} · modeled fraction remaining on linear axes</p>
    <ProfileWashout minutes={single.halfLifeMin} unit={time.unit}>{plot}</ProfileWashout>
    <figcaption className="figure-caption">The dashed line marks one catalog half-life, when 50% remains. This first-order model assumes instantaneous input and constant elimination.</figcaption>
  </figure>;
  return <figure className="scientific-frame my-6">
      <InstrumentHeader model label="Elimination" reference={`Time (${time.unit}) · remaining (%)`} />
    <Kicker>Half-life model</Kicker>
    <h2 className="font-display text-xl font-semibold">Single-dose washout</h2>
    <figcaption className="figure-note mt-1">Fraction remaining from equal starting amounts, using the catalog’s representative half-lives.</figcaption>
    <ul className="my-3 flex flex-wrap gap-4 text-sm">{hormones.map((h,i) => <li key={h.slug} className={i ? "text-accent-teal" : "text-accent"}>
      {i ? "┄" : "━"} {h.name} · {h.halfLifeMin ? h.halfLife : "Unknown"}
    </li>)}</ul>
    {end > 0 ? <div className="grid grid-cols-[auto_1fr] gap-2 text-xs text-secondary">
      <div className="flex flex-col justify-between text-right"><span>100%</span><span>50%</span><span>0%</span></div>
      {plot}
      <div className="col-start-2 flex justify-between"><span>0</span><span>Elapsed time</span><span>{time.value} {time.unit}</span></div>
    </div> : <p className="figure-note">Neither molecule has a numeric catalog half-life to plot.</p>}
  </figure>;
}
