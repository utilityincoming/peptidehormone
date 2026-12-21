import assert from "node:assert/strict";
import test from "node:test";
import { createElement as el } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Inline, MolecularWeight, ReviewDate } from "../components/Inline";
import { comparisonMatrix, matrixText } from "./comparison-matrix";
import { getHormone } from "./hormones";
import { figureRegistry, validateFigures } from "./figure-registry";

test("inline fragments separate once, including across absent optional content", () => {
  for (const parts of [["Unknown", "Affinity"], ["~minutes", "(biphasic clearance)"],
    ["hormone", "1", "essay"], ["PDB", "7RYC"]]) {
    const markup = renderToStaticMarkup(el(Inline, { children: parts.flatMap(s => [null, el("span", { key: s }, s)]) }));
    assert.equal(markup.replace(/<[^>]+>/g, ""), parts.join(" "));
  }
});

test("page-local numbering and text requirements", () => {
  const next = figureRegistry();
  assert.deepEqual([next(), next(), figureRegistry()()], ["01", "02", "01"]);
  const plate = { mark: "Fig. 01", text: "Time and fraction remaining for the washout panel.", terms: ["Time", "remaining", "washout"] };
  validateFigures([plate]);
  assert.throws(() => validateFigures([plate, plate]), /Duplicate/);
  assert.throws(() => validateFigures([{ ...plate, text: "short" }]), /40/);
  assert.throws(() => validateFigures([{ ...plate, terms: ["GIP receptor"] }]), /GIP receptor/);
});

test("semaglutide and tirzepatide matrix transcript snapshot", () => {
  const matrix = comparisonMatrix([getHormone("semaglutide")!, getHormone("tirzepatide")!], false);
  assert.equal(matrixText(matrix), `GLP-1 receptor: Semaglutide: Activates. Affinity · IC50 0.38 nM (Displacement of [125I]-GLP1 from human GLP1 receptor expressed in BHK cells after 2 hrs in absence of human serum albumin) / Tirzepatide: Activates. Affinity · Ki 4.23 nM (Radioligand competition in membranes expressing the cloned human receptor)
GIP receptor: Semaglutide: Unknown. Affinity · Unknown / Tirzepatide: Activates. Affinity · Ki 0.135 nM (Radioligand competition in membranes expressing the cloned human receptor)`);
});

test("review dates and molecular weights keep one space in server HTML", () => {
  const text = (element: import("react").ReactNode) => renderToStaticMarkup(element).replace(/<[^>]+>/g, "");
  assert.equal(text(el(ReviewDate, { date: "November 2026" })), "reviewed November 2026");
  assert.equal(text(el(MolecularWeight, { mass: 1007.2 })), "~1,007.2 Da");
});
