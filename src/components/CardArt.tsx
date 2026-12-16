import { accentRGB, getFamily } from "@/lib/families";
import { cardArt, cardArtAlt, type ArtMark } from "@/lib/card-art";

const CORAL = "#E4694B";
const SLATE = "#1C2A33";

function polar(cx: number, cy: number, r: number, a: number) {
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

function Marks({ marks, w, h }: { marks: ArtMark[]; w: number; h: number }) {
  const sx = w / 100;
  const sy = h / 100;
  const s = Math.min(sx, sy);
  return (
    <>
      {marks.map((mark, i) => {
        if (mark.kind === "rays") {
          const x = mark.x * sx;
          const y = mark.y * sy;
          return (
            <g key={i} stroke={CORAL} fill="none" strokeWidth={1}>
              {Array.from({ length: mark.count }, (_, n) => {
                const a = mark.rot + (n / mark.count) * Math.PI * 2;
                const len = mark.len * s;
                return <line key={n} x1={x} y1={y} x2={x + Math.cos(a) * len} y2={y + Math.sin(a) * len} />;
              })}
            </g>
          );
        }
        if (mark.kind === "arcs") {
          const cx = mark.cx * sx;
          const cy = mark.cy * sy;
          const r = mark.r * s;
          const [x1, y1] = polar(cx, cy, r, mark.start);
          const [x2, y2] = polar(cx, cy, r, mark.start + mark.sweep);
          const large = mark.sweep > Math.PI ? 1 : 0;
          return (
            <path
              key={i}
              d={`M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`}
              stroke={CORAL}
              fill="none"
              strokeWidth={1.25}
            />
          );
        }
        if (mark.kind === "matrix") {
          const dots = [];
          for (let row = 0; row < mark.rows; row++) {
            for (let col = 0; col < mark.cols; col++) {
              dots.push(
                <circle
                  key={`${row}-${col}`}
                  cx={mark.ox * sx + col * mark.gap * s}
                  cy={mark.oy * sy + row * mark.gap * s}
                  r={mark.dot * s}
                  fill={CORAL}
                />,
              );
            }
          }
          return <g key={i}>{dots}</g>;
        }
        const cx = mark.cx * sx;
        const cy = mark.cy * sy;
        return (
          <g key={i} fill="none" stroke={CORAL} strokeWidth={1}>
            {Array.from({ length: mark.n }, (_, n) => (
              <circle key={n} cx={cx} cy={cy} r={(mark.r + n * mark.r * 0.55) * s} />
            ))}
          </g>
        );
      })}
    </>
  );
}

export function CardArt({
  slug,
  family,
  clause,
}: {
  slug: string;
  family: string;
  clause: string;
}) {
  const spec = cardArt(slug, family);
  const record = getFamily(family);
  const name = record?.name ?? "peptide";
  const alt = cardArtAlt(name, spec.kinds, clause);
  const tint = accentRGB(record?.accent ?? "text-accent");
  const plate = (w: number, h: number, hidden: boolean) => (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      role={hidden ? undefined : "img"}
      aria-label={hidden ? undefined : alt}
      aria-hidden={hidden ? true : undefined}
      className={hidden ? "card-art card-art-wide" : "card-art card-art-narrow"}
    >
      <rect width={w} height={h} fill={SLATE} />
      <Marks marks={spec.marks} w={w} h={h} />
      <rect width={w} height={h} fill={`rgb(${tint})`} fillOpacity={0.08} />
    </svg>
  );
  return (
    <div className="card-art-frame">
      {plate(320, 240, false)}
      {plate(768, 432, true)}
    </div>
  );
}
