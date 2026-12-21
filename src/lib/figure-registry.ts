// Allocate in the parent JSX, before React schedules child renders.
export function figureRegistry() {
  let count = 0;
  return () => String(++count).padStart(2, "0");
}

export function validateFigures(figures: { mark: string; text: string; terms: string[] }[]) {
  const seen = new Set<string>();
  for (const { mark, text, terms } of figures) {
    if (seen.has(mark)) throw new Error(`Duplicate figure number: ${mark}`);
    seen.add(mark);
    const normalized = text.replace(/\s+/g, " ").trim().toLowerCase();
    if (normalized.length < 40) throw new Error(`${mark}: text version shorter than 40 characters`);
    for (const term of terms) {
      if (!normalized.includes(term.toLowerCase())) throw new Error(`${mark}: missing ${term} in text version`);
    }
  }
}
