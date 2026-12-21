import { ink, type InkPair } from "@/lib/figure-palette";

export type NodeKind = "receptor" | "effector" | "messenger";

export const relayLegend = [
  { role: "receptor", label: "Receptor" },
  { role: "effector", label: "Effector" },
  { role: "messenger", label: "Second messenger" },
  { role: "step", label: "Cited step" },
] as const;

// All three glyphs share the same centre and vertical extent. Reuse them in keys.
export function RelayShape({ kind, pair }: { kind: NodeKind; pair: InkPair }) {
  const color = ink("receptor", pair);
  return (
    <g stroke={color} strokeWidth="2" fill={ink("inset", pair)}>
      {kind === "receptor" ? (
        <path d="M-12 -9 H12 Q16 -9 15 -5 L11 6 Q10 9 7 9 H-7 Q-10 9 -11 6 L-15 -5 Q-16 -9 -12 -9Z" fill={color} />
      ) : kind === "effector" ? (
        <rect x="-9" y="-9" width="18" height="18" />
      ) : (
        <circle r="9" fill={ink("ligand", pair)} />
      )}
    </g>
  );
}

export function RelayNode({ kind, pair, x, y, label, side = "right" }: {
  kind: NodeKind; pair: InkPair; x: number; y: number; label: string;
  side?: "right" | "left" | "above" | "below";
}) {
  const dx = kind === "receptor" ? 22 : 16;
  return (
    <g transform={`translate(${x} ${y})`} data-node={kind}>
      <RelayShape kind={kind} pair={pair} />
      <text x={side === "right" ? dx : side === "left" ? -dx : 0}
        y={side === "above" ? -17 : side === "below" ? 29 : 5}
        textAnchor={side === "right" ? "start" : side === "left" ? "end" : "middle"}
        fill={ink("ink", pair)} stroke={ink("inset", pair)} strokeWidth="4" paintOrder="stroke"
        fontSize="16" fontWeight="500">{label}</text>
    </g>
  );
}

export function RelayStep({ d, pair, unresolved = false }: { d: string; pair: InkPair; unresolved?: boolean }) {
  return <path d={d} data-step={unresolved ? "unresolved" : "cited"} fill="none"
    stroke={ink("ink", pair)} strokeWidth="1.75" strokeDasharray={unresolved ? "5 4" : undefined} />;
}

// In wider editorial diagrams the label and its annotation sit inside the glyph.
export function ReceptorFrame({ x, y, width, height }: {
  x: number; y: number; width: number; height: number;
}) {
  const inset = Math.min(width * .12, height * .22);
  const r = Math.min(7, inset);
  return (
    <path data-receptor="" transform={`translate(${x} ${y})`}
      d={`M${r} 0 H${width - r} Q${width} 0 ${width - 1} ${r}
          L${width - inset} ${height - r} Q${width - inset - 1} ${height} ${width - inset - r} ${height}
          H${inset + r} Q${inset + 1} ${height} ${inset} ${height - r}
          L1 ${r} Q0 0 ${r} 0Z`}
      stroke="var(--plate-receptor, #033D3D)" strokeWidth="2" fill="var(--plate-inset, #F7F3EB)" />
  );
}
