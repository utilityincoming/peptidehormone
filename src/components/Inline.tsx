import { Children, Fragment, type ReactNode } from "react";

export function Inline({ children }: { children: ReactNode }) {
  return Children.toArray(children).map((child, index) =>
    <Fragment key={index}>{index > 0 && " "}{child}</Fragment>);
}

export function ReviewDate({ date }: { date: string }) {
  return <Inline>reviewed{date}</Inline>;
}

export function MolecularWeight({ mass, approximate }: { mass: number; approximate?: boolean }) {
  return (
    <Inline>
      {`${approximate ? "≈ " : "~"}${mass.toLocaleString("en-US")}`}
      <span className="text-base font-medium text-ink/50">Da</span>
    </Inline>
  );
}
