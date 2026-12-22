import { LINK } from "@/components/insight";
import { StickyGuide } from "./StickyGuide";

type GuideProps = { ctaLabel: string } & (
  | { slot: "inline" }
  | { slot: "sticky" }
  | {
      slot: "card" | "clinic";
      audience: "b2c" | "b2b";
      heading: string;
      body: string;
    }
);

export function VendorCard(props: GuideProps) {
  const { slot, ctaLabel } = props;
  const link = {
    href: `https://www.bacteriostaticwater.com/?utm_source=peptidehormone&utm_medium=referral&utm_campaign=bac-water-came-back&utm_content=${slot}`,
    rel: "noopener noreferrer",
    "data-link-slot": slot,
    "data-outbound": "bacteriostaticwater",
  };
  if (props.slot === "inline") return <a {...link} className={LINK}>{ctaLabel}</a>;
  if (props.slot === "sticky") {
    return (
      <StickyGuide>
        <a {...link} target="_blank" className="flex min-h-11 flex-1 items-center text-sm font-semibold text-accent">
          {ctaLabel}<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </StickyGuide>
    );
  }

  const { audience, heading, body } = props;
  return (
    <aside data-audience={audience} aria-labelledby={`guide-${slot}`}
      className="my-8 rounded-[var(--card-radius)] border border-ink/25 border-t-accent bg-surface p-6 sm:p-8">
      <h3 id={`guide-${slot}`} className="font-display text-2xl font-semibold">{heading}</h3>
      <p className="mt-2 text-[15px] leading-7 text-secondary">{body}</p>
      <a {...link} className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-[var(--card-radius)] border border-accent px-4 py-2 text-center text-sm font-semibold text-accent hover:bg-accent/10 sm:w-auto">
        {ctaLabel}
      </a>
      {audience === "b2b" && (
        <p className="mt-3 text-sm">
          <a href="mailto:contact@bacteriostaticwater.com?subject=Question%20about%20case%20documentation" className={LINK}>Email the guide a documentation question</a>
        </p>
      )}
    </aside>
  );
}
