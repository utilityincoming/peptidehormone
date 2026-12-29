// Shared by the React wordmark, next/og and the standalone Node asset builder.
export function chainPath({ nodes }) {
  return "M" + nodes.map(([x, y]) => `${x} ${y}`).join(" ");
}

export function chainSvg(mark, { viewBox = mark.viewBox, colors = mark.light, adaptive = false } = {}) {
  const style = adaptive ? `
  <style>
    .chain { color: ${colors.chain} }
    .end { fill: ${colors.end} }
    @media (prefers-color-scheme: dark) {
      .chain { color: ${mark.dark.chain} }
      .end { fill: ${mark.dark.end} }
    }
  </style>` : "";
  const group = adaptive ? 'class="chain" fill="currentColor"' : `fill="${colors.chain}"`;
  const end = adaptive ? 'class="end" ' : `fill="${colors.end}" `;
  const circles = mark.nodes.map(([x, y], i) =>
    `    <circle ${i === mark.nodes.length - 1 ? end : ""}cx="${x}" cy="${y}" r="${mark.radius}"/>`
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${style}
  <g ${group}>
    <path d="${chainPath(mark)}" fill="none" stroke="${adaptive ? "currentColor" : colors.chain}" stroke-width="${mark.stroke}"/>
${circles.join("\n")}
  </g>
</svg>`;
}
