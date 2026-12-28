// mg / (g/mol) gives mmol. One µmol per mL gives one mM.
export function positive(value: string) {
  const n = Number(value);
  return /^\d*\.?\d+(?:e[+-]?\d+)?$/i.test(value) && n > 0 && Number.isFinite(n) ? n : NaN;
}

export function molar(mg: number, ml: number, weight: number) {
  const amount = mg / weight * 1000;
  const concentration = amount / ml;
  return [mg, ml, weight, amount, concentration].every(n => Number.isFinite(n) && n > 0)
    ? { amount, concentration } : null;
}

export function dilution(stock: number, factor: number, steps: number) {
  if (!Number.isFinite(stock) || stock <= 0 || !Number.isFinite(factor) || factor <= 1 ||
    !Number.isInteger(steps) || steps < 1 || steps > 12) return [];
  const rows = Array.from({length:steps}, (_,i) => stock / factor ** (i+1));
  return rows.every(n => n > 0 && Number.isFinite(n)) ? rows : [];
}

export function significant(n: number, digits: number) {
  if (!(n > 0 && Number.isFinite(n))) return "—";
  return n.toPrecision(digits);
}
