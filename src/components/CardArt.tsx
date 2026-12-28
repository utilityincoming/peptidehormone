import { accentRGB, getFamily } from "@/lib/families";
import { cardArt, cardArtAlt, type ArtMark } from "@/lib/card-art";

const TEAL = "#0F5E63";
const OXBLOOD = "#7A2B2B";
const BONE = "#F2ECE1";

const r2 = (n: number) => Math.round(n * 100) / 100;

function polar(cx: number, cy: number, r: number, a: number) {
  return [r2(cx + r * Math.cos(a)), r2(cy + r * Math.sin(a))];
}

function Marks({ marks, w, h, ink }: { marks: ArtMark[]; w: number; h: number; ink: string }) {
  const sx = w / 100;
  const sy = h / 100;
  const s = Math.min(sx, sy);
  return (
    <>
      {marks.map((mark, i) => {
        if (mark.kind === "rays") {
          const x = r2(mark.x * sx);
          const y = r2(mark.y * sy);
          return (
            <g key={i} stroke={ink} fill="none" strokeWidth={1}>
              {Array.from({ length: mark.count }, (_, n) => {
                const a = mark.rot + (n / mark.count) * Math.PI * 2;
                const len = mark.len * s;
                return <line key={n} x1={x} y1={y} x2={r2(x + Math.cos(a) * len)} y2={r2(y + Math.sin(a) * len)} />;
              })}
            </g>
          );
        }
        if (mark.kind === "arcs") {
          const cx = r2(mark.cx * sx);
          const cy = r2(mark.cy * sy);
          const r = r2(mark.r * s);
          const [x1, y1] = polar(cx, cy, r, mark.start);
          const [x2, y2] = polar(cx, cy, r, mark.start + mark.sweep);
          const large = mark.sweep > Math.PI ? 1 : 0;
          return (
            <path
              key={i}
              d={`M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`}
              stroke={ink}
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
                  cx={r2(mark.ox * sx + col * mark.gap * s)}
                  cy={r2(mark.oy * sy + row * mark.gap * s)}
                  r={r2(mark.dot * s)}
                  fill={ink}
                />,
              );
            }
          }
          return <g key={i}>{dots}</g>;
        }
        const cx = r2(mark.cx * sx);
        const cy = r2(mark.cy * sy);
        return (
          <g key={i} fill="none" stroke={ink} strokeWidth={1}>
            {Array.from({ length: mark.n }, (_, n) => (
              <circle key={n} cx={cx} cy={cy} r={r2((mark.r + n * mark.r * 0.55) * s)} />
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
  className = "",
}: {
  slug: string;
  family: string;
  clause: string;
  className?: string;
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
      <rect width={w} height={h} fill={BONE} />
      <defs>
        <g id={`marks-${slug}-${w}`}>
          <Marks marks={spec.marks} w={w} h={h} ink="currentColor" />
        </g>
      </defs>
      <use href={`#marks-${slug}-${w}`} color={OXBLOOD} transform="translate(1.5 1)" />
      <use href={`#marks-${slug}-${w}`} color={TEAL} />
      <rect width={w} height={h} fill={`rgb(${tint})`} fillOpacity={0.06} />
    </svg>
  );
  return (
    <div className={`card-art-frame optical-field ${className}`}>
      <div className="misreg">
        {plate(320, 240, false)}
        {plate(768, 432, true)}
      </div>
    </div>
  );
}
