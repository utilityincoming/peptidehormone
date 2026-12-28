import { Inline } from "../Inline";
import { FigurePlate } from "@/components/figure/FigurePlate";
import { inkPairForFamily } from "@/lib/figure-palette";
import { Kicker } from "@/components/Kicker";
import { halfLifeForLink, type Hormone } from "@/lib/hormones";

import { ProfileWashout } from "../ProfileWashout";

// A published range or formulation-specific estimate need not be a model input.
function halfLifeNote(h: Hormone) {
  if (h.halfLifeMin) return h.pkNote;
  if (!h.halfLife) return h.pkNote ?? "No circulating half-life estimate is available.";
  switch (h.slug) {
    case "kisspeptin": return "The estimate depends on the fragment studied.";
    case "cjc-1295":
    case "brenipatide": return [h.pkNote, "No single value was selected from the reported range."].filter(Boolean).join(" ");
    default: return h.pkNote ?? "No single estimate was selected for modeling.";
  }
}

export function HalfLifeOverlay({ hormones, n }: { hormones: Hormone[]; n: string }) {
  const end = Math.max(...hormones.map(h => h.halfLifeMin ?? 0)) * 5;
  const time = halfLifeForLink(end);
  const endLabel = Number(time.value.toFixed(time.unit === "min" ? 2 : 1));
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
          return <path key={h.slug} d={points.join(" ")} fill="none" stroke={i ? "var(--figure-analog)" : "var(--figure-native)"} strokeDasharray={i === 1 ? "6 4" : i > 1 ? "1.4 2.6" : undefined} strokeWidth="var(--plot-stroke)" vectorEffect="non-scaling-stroke" />;
        })}
      </svg>;
  const pair = inkPairForFamily(hormones[0].family);
  const remaining = "after one half-life 50% remains, after two 25%, after three 12.5%, after four 6.25%, and after five about 3%";
  if (single?.halfLifeMin) return <FigurePlate n={n} id="half-life-model" className="mt-4" model label="Elimination" pair={pair}
      reference={`Time (${time.unit}) · remaining (%)`}
      secondLine={single.slug === "oxytocin" ? "Half remains at the dashed line." : undefined}
      caption={single.slug === "oxytocin" ? "The model tracks oxytocin clearance." : <>The dashed line marks one catalog half-life, when 50% remains. This first-order model assumes instantaneous input and constant elimination.</>}
      credit={single.pkSources?.length
        ? <>{single.pkSources.map((r, i) => <span key={r.url}>{i ? " · " : ""}<a href={r.url}>{r.label}</a></span>)}</>
        : <>Catalog half-life for {single.name}: {single.halfLife}.</>}
      requiredTerms={["Time", "remaining", single.name]}
    textVersion={<p>Single-dose elimination. Time ({time.unit}) and percentage remaining. Modeled fraction of {single.name} remaining after a single dose, with a half-life of {single.halfLife}: {remaining}. The model assumes instantaneous input and constant elimination.</p>}>
    <h3 className="font-display text-lg font-semibold">Single-dose elimination</h3>
    <p className="figure-note mb-4">{single.halfLife} · modeled fraction remaining on linear axes</p>
    <ProfileWashout minutes={single.halfLifeMin} unit={time.unit}>{plot}</ProfileWashout>
  </FigurePlate>;
  const modeled = hormones.filter((h) => h.halfLifeMin);
  return <FigurePlate n={n} id="half-life-model" className="my-6" model={end > 0} label={end > 0 ? "Elimination" : "Half-life evidence"} pair={pair}
    reference={end > 0 ? `Time (${time.unit}) · remaining (%)` : undefined}
    caption={end > 0
      ? <>Single-dose washout for {hormones.map((h) => h.name).join(" and ")}, each curve from its catalog half-life under a first-order model.</>
      : <>Neither molecule has a single half-life estimate suitable for a curve, so none is drawn.</>}
    credit={<>Catalog half-lives, with the pharmacokinetic sources linked under each molecule.</>}
    requiredTerms={[...hormones.map(h => h.name), ...(end ? ["Time", "remaining"] : [])]}
    textVersion={<>
      {end > 0 && <p>Single-dose washout. Time ({time.unit}) and percentage remaining.</p>}
      {hormones.map((h) => <p key={h.slug}>{h.name}: {h.halfLifeMin ? `half-life ${h.halfLife}; ${remaining}.` : `no curve. ${halfLifeNote(h) ?? ""}`}</p>)}
      {modeled.length > 0 && <p>Each curve assumes instantaneous input and a constant fraction eliminated per unit time, with no ongoing release from an implant or depot.</p>}
    </>}>
    <Kicker>{end > 0 ? "Half-life model" : "Half-life evidence"}</Kicker>
    <h2 className="font-display text-xl font-semibold">{end > 0 ? "Single-dose washout" : "Why no curve is shown"}</h2>
    {end > 0 && <p className="figure-note mt-1">
      Each curve shows the fraction remaining after instantaneous input with a constant fraction eliminated per unit time.
      The model excludes ongoing release from an implant or depot.
    </p>}
    <ul className="my-3 grid gap-4 text-sm sm:grid-cols-2">
      {hormones.map((h, i) => (
        <li key={h.slug} className="min-w-0">
          <p className="font-medium">
            {h.halfLifeMin ? <span aria-hidden className={i ? "text-accent-blue" : "text-accent"}>{i === 1 ? "╍ " : i > 1 ? "┈ " : "━ "}</span> : null}
            {h.name}{h.halfLife && ` · ${h.halfLife}`}
          </p>
          {(!h.halfLifeMin || h.pkNote) && (
            <p className="figure-note mt-1">{!h.halfLifeMin && <strong>No curve. </strong>}{halfLifeNote(h)}</p>
          )}
          <Inline>{h.pkSources?.map(record => (
            <a key={record.url} className="mt-1 mr-3 inline-block text-accent underline" href={record.url}>
              {record.label}
            </a>
          ))}</Inline>
        </li>
      ))}
    </ul>
    {end > 0 && <div className="grid grid-cols-[auto_1fr] gap-2 text-xs text-secondary">
      <div className="flex flex-col justify-between text-right"><span>100%</span><span>50%</span><span>0%</span></div>
      {plot}
      <div className="col-start-2 flex justify-between"><span>0</span>{" "}<span>Elapsed time</span>{" "}<span>{endLabel} {time.unit}</span></div>
    </div>}
  </FigurePlate>;
}
