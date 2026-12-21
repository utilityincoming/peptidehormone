import type { ReactNode } from "react";

export function FigureMark({ n }: { n: string }) {
  return <p className="figure-mark">Fig. {n}</p>;
}

export function FigureCaption({ children }: { children: ReactNode }) {
  return <p className="figure-caption-serif">{children}</p>;
}

export function FigureCredit({ children }: { children: ReactNode }) {
  return <p className="figure-credit">{children}</p>;
}

export function FigureLegend({
  items,
}: {
  items: { label: string; color: string }[];
}) {
  return (
    <ul className="figure-legend">
      {items.map((item) => (
        <li key={item.label}>
          <span>
            <i className="figure-swatch" style={{ background: item.color }} aria-hidden />
            {item.label}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function ScaleBar({ label }: { label: string }) {
  return (
    <p className="scale-bar numeral">
      <svg width="48" height="8" aria-hidden viewBox="0 0 48 8">
        <path d="M1 6H47M1 2v4M47 2v4" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>{" "}
      {label}
    </p>
  );
}

export function FigureText({ children }: { children: ReactNode }) {
  return (
    <details className="figure-text">
      <summary>Full text version</summary>
      <div className="figure-credit">{children}</div>
    </details>
  );
}
