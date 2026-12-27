import assert from "node:assert/strict";
import test from "node:test";
import {
  LEVELS, PEPTIDES, WEEKS_MAX, WEEKS_MIN,
  decodePlan, doseForLevel, encodePlan, formatDose, summarizePlan, supplyFor, unreachedTarget, weeklyDoses,
} from "./cycle-planner";

const mg = (id: string, level: (typeof LEVELS)[number], weeks: number) =>
  weeklyDoses(PEPTIDES[id], level, weeks).map((d) => d / 1000);
const runs = (...pairs: [dose: number, weeks: number][]) => pairs.flatMap(([d, n]) => Array(n).fill(d));

test("stepped compounds follow the cited schedule week by week", () => {
  assert.deepEqual(mg("semaglutide", "advanced", 18), runs([0.25, 4], [0.5, 4], [1, 4], [1.7, 4], [2.4, 2]));
  assert.deepEqual(mg("tirzepatide", "advanced", 22), runs([2.5, 4], [5, 4], [7.5, 4], [10, 4], [12.5, 4], [15, 2]));
  assert.deepEqual(mg("retatrutide", "advanced", 14), runs([2, 4], [4, 4], [8, 4], [12, 2]));
  assert.deepEqual(mg("cagrilintide", "advanced", 8), runs([0.6, 2], [1.2, 2], [2.4, 2], [4.5, 2]));
  assert.deepEqual(mg("eloralintide", "advanced", 10), runs([3, 4], [6, 4], [9, 2]));
  // NCT04667377, table 4.1.4:1, groups B, C and D.
  assert.deepEqual(mg("survodutide", "beginner", 20), runs([0.3, 2], [0.6, 2], [0.9, 2], [1.2, 4], [1.8, 4], [2.4, 6]));
  assert.deepEqual(mg("survodutide", "intermediate", 20), runs([0.3, 2], [0.6, 2], [0.9, 2], [1.2, 4], [1.8, 2], [2.4, 2], [3, 2], [3.6, 4]));
  assert.deepEqual(mg("survodutide", "advanced", 20), runs([0.3, 2], [0.6, 2], [0.9, 2], [1.2, 2], [1.8, 2], [2.4, 2], [3.3, 2], [4.2, 2], [4.8, 4]));
});

test("every level of a stepped compound lands on a published target the longest plan can show", () => {
  for (const p of Object.values(PEPTIDES).filter((x) => x.escalation)) {
    const targets = p.escalation!.schedules.map((s) => s.at(-1)!.dose);
    assert.deepEqual([targets[0], targets.at(-1)], [p.doseLow, p.doseHigh], p.id);
    for (const steps of p.escalation!.schedules) {
      assert.equal(steps[0].week, 1, p.id);
      steps.slice(1).forEach((s, i) => assert.ok(s.week > steps[i].week && s.dose >= steps[i].dose, p.id));
    }
    for (const level of LEVELS) {
      assert.ok(targets.includes(doseForLevel(p, level)), `${p.id} ${level}`);
      assert.equal(unreachedTarget(p, level, WEEKS_MAX), null, `${p.id} ${level}`);
    }
  }
  // 2.05 mg is halfway between two label doses; a tie takes the lower.
  assert.equal(doseForLevel(PEPTIDES.semaglutide, "intermediate"), 1700);
});

test("a plan that ends before the target says so, and only then", () => {
  assert.deepEqual(unreachedTarget(PEPTIDES.semaglutide, "beginner", 6), { target: 1700, week: 13, reached: 500 });
  assert.notEqual(unreachedTarget(PEPTIDES.semaglutide, "beginner", 12), null);
  assert.equal(unreachedTarget(PEPTIDES.semaglutide, "beginner", 13), null);
  assert.equal(unreachedTarget(PEPTIDES["bpc-157"], "advanced", WEEKS_MIN), null);
});

test("supply accumulates the doses shown, including steps and off weeks", () => {
  const sema = supplyFor(PEPTIDES.semaglutide, "beginner", 6);
  assert.equal(sema.totalMcg, 4 * 250 + 2 * 500);
  assert.deepEqual(sema.cumulative.map((c) => c.mcg), [250, 500, 750, 1000, 1500, 2000]);
  // 4×0.25 + 4×0.5 + 4×1 = 7 mg, then 1.7 mg a week: the third 5 mg vial opens in week 14.
  assert.deepEqual(supplyFor(PEPTIDES.semaglutide, "beginner", 14).cumulative.slice(11).map((c) => c.vials), [2, 2, 3]);

  const ghk = supplyFor(PEPTIDES["ghk-cu"], "beginner", 10); // 6 on / 3 off
  assert.deepEqual(ghk.cumulative.slice(5).map((c) => c.mcg), [42000, 42000, 42000, 42000, 49000]);
  for (const p of Object.values(PEPTIDES)) for (const level of LEVELS) {
    const line = supplyFor(p, level, 24);
    assert.equal(line.cumulative.at(-1)!.mcg, line.totalMcg);
    assert.equal(line.cumulative.at(-1)!.vials, line.vials);
  }
});

test("a saved plan keeps lengths up to the new limit and clamps beyond it", () => {
  const plan = { goal: "metabolic", weeks: 24, level: "advanced" as const, active: ["retatrutide"] };
  assert.deepEqual(decodePlan(encodePlan(plan)), plan);
  assert.equal(decodePlan("custom~99~beginner~bpc-157")!.weeks, WEEKS_MAX);
  assert.equal(summarizePlan(plan).lines[0].totalMcg, 4 * 2000 + 4 * 4000 + 4 * 8000 + 12 * 12000);
});

test("doses switch from micrograms to milligrams at 1 mg", () => {
  assert.deepEqual([250, 1000, 2400, 12500].map(formatDose), ["250 mcg", "1 mg", "2.4 mg", "12.5 mg"]);
});
