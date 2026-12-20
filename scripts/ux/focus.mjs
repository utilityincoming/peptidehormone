// Runs inside the browser while a keyboard target is focused.
export function inspectRing() {
  const el = document.activeElement;
  if (el === document.body) return null;
  const style = getComputedStyle(el);
  const ctx = document
    .createElement("canvas")
    .getContext("2d", { willReadFrequently: true });
  // Composite transparent ancestor surfaces in paint order.
  const chain = [];
  for (let p = el.parentElement; p; p = p.parentElement)
    chain.unshift(getComputedStyle(p));
  // An opaque, centered, unblurred outer shadow surrounds the outline on
  // both edges, even over the paper grain. Reject partial coverage.
  const shadow = style.boxShadow.replace(/^(?:rgba?\([^)]+\) [^,]+ inset, )+/, "");
  const halo = /^(rgb\([^)]+\)) 0px 0px 0px ([\d.]+)px$/.exec(shadow);
  const offset = parseFloat(style.outlineOffset);
  const surrounds = halo && offset > 0 &&
    Number(halo[2]) > offset + parseFloat(style.outlineWidth);
  const complex = Number(style.opacity) < 1 || chain.some(
    (s) => Number(s.opacity) < 1 || (!surrounds && s.backgroundImage !== "none"),
  );
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, 1, 1);
  const luminance = () =>
    Array.from(ctx.getImageData(0, 0, 1, 1).data)
      .slice(0, 3)
      .map((c) => c / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
      .reduce((v, c, i) => v + c * [0.2126, 0.7152, 0.0722][i], 0);
  for (const s of chain) {
    ctx.fillStyle = s.backgroundColor;
    ctx.fillRect(0, 0, 1, 1);
  }
  if (surrounds) {
    ctx.fillStyle = halo[1];
    ctx.fillRect(0, 0, 1, 1);
  }
  const bg = luminance();
  ctx.fillStyle = style.outlineColor;
  ctx.fillRect(0, 0, 1, 1);
  const fg = luminance();
  window.uxVisited ??= new Set();
  if (window.uxVisited.has(el)) return { cycle: true };
  window.uxVisited.add(el);
  return {
    label: (el.getAttribute("aria-label") || el.textContent || el.tagName)
      .trim()
      .slice(0, 80),
    visible:
      style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0,
    ratio: complex
      ? null
      : (Math.max(bg, fg) + 0.05) / (Math.min(bg, fg) + 0.05),
  };
}
