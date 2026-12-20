import { expect, test } from "@playwright/test";
import { Citation } from "../../../src/app/pipeline/Citation";
import { LandscapeEngagement } from "../../../src/app/pipeline/LandscapeEngagement";
import { build } from "esbuild";
import { SequenceViewer } from "../../../src/components/SequenceViewer";
import { GlossaryTip } from "../../../src/components/GlossaryTip";
import MobileNav from "../../../src/components/MobileNav";
import SearchDialog from "../../../src/components/SearchDialog";
import HalfLifeCalculator from "../../../src/components/tools/HalfLifeCalculator";
import AnalogComparer from "../../../src/components/tools/AnalogComparer";
import CyclePlanner from "../../../src/components/tools/CyclePlanner";

test("public control selectors resolve to keyboard and pointer states", async ({
  page,
}) => {
  for (const [path, states, disclosure] of [
    [
      "/hormones/oxytocin",
      SequenceViewer.states,
      "Inspect sequence and chemical features",
    ],
    ["/hormones/oxytocin", GlossaryTip.states, ""],
    ["/tools/half-life", HalfLifeCalculator.states, ""],
    ["/tools/compare", AnalogComparer.states, ""],
    ["/tools/cycle-planner?g=custom", CyclePlanner.states, ""],
    ["/pipeline", LandscapeEngagement.states, ""],
    ["/pipeline", Citation.states, ""],
    ["/catalog", MobileNav.states, ""],
    ["/catalog", SearchDialog.states, ""],
  ] as const) {
    await page.goto(path);
    if (disclosure) await page.getByText(disclosure, { exact: true }).click();
    const control = page.locator(states.default).first();
    await expect(control).toBeVisible();
    await control.hover();
    await expect(page.locator(states.hover).first()).toBeVisible();
    await page.keyboard.press("Tab");
    await control.focus();
    await expect(page.locator(states["focus-visible"]).first()).toBeFocused();
  }
});

test("empty and disabled APIs preserve native fallbacks", async ({ page }) => {
  const result = await build({
    stdin: {
      resolveDir: process.cwd(),
      loader: "tsx",
      contents: `
    import {createRoot} from "react-dom/client";
    import {AppRouterContext} from "next/dist/shared/lib/app-router-context.shared-runtime";
    import {SequenceViewer} from "./src/components/SequenceViewer";
    import {sequenceFor} from "./src/lib/sequences";
    import {GlossaryTip} from "./src/components/GlossaryTip";
    import MobileNav from "./src/components/MobileNav";
    import SearchDialog from "./src/components/SearchDialog";
    const seq=sequenceFor("oxytocin");
    createRoot(document.body).render(<AppRouterContext.Provider value={{push(){},prefetch(){}}}>
      <SequenceViewer seq={seq} disabled/><SequenceViewer seq={{...seq,residues:"",chains:[]}}/>
      <GlossaryTip slug="peptide" disabled/><GlossaryTip slug="absent-term"/>
      <MobileNav primaryLinks={[]} moreLinks={[]}/><MobileNav primaryLinks={[]} disabled/>
      <SearchDialog disabled/>
    </AppRouterContext.Provider>);
  `,
    },
    bundle: true,
    write: false,
    jsx: "automatic",
    format: "iife",
    banner: { js: "var process={env:{NODE_ENV:'production'}};" },
    define: { "process.env.NODE_ENV": '"production"' },
  });
  await page.route("**/gate-one-states", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<!doctype html><html lang=en><title>State contract fixture</title><body></body></html>",
    }),
  );
  await page.goto("/gate-one-states");
  await page.addScriptTag({ content: result.outputFiles[0].text });
  for (const states of [
    SequenceViewer.states,
    GlossaryTip.states,
    MobileNav.states,
  ]) {
    await expect(page.locator(states.empty)).toBeVisible();
    await expect(page.locator(states.disabled).first()).toBeDisabled();
  }
  await expect(page.locator(SearchDialog.states.disabled)).toBeDisabled();
  await page.keyboard.press("/");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("data-bound controls publish their capacity and missing-data states", async ({
  page,
}) => {
  await page.goto("/tools/half-life?molecule=bpc-157");
  await expect(page.locator(HalfLifeCalculator.states.disabled)).toBeDisabled();
  await expect(page.locator(HalfLifeCalculator.states.empty)).toBeVisible();
  await page.goto("/tools/compare?ids=oxytocin");
  await expect(page.locator(AnalogComparer.states.empty)).toBeVisible();
  await page.goto(
    "/tools/compare?ids=oxytocin,amylin,ss-31,bpc-157,semaglutide,tirzepatide,retatrutide,tb-500",
  );
  await expect(page.locator(AnalogComparer.states.disabled)).toBeDisabled();
  await page.goto("/tools/cycle-planner?g=custom");
  await expect(page.locator(CyclePlanner.states.empty)).toBeVisible();
  await page.goto(
    "/tools/cycle-planner?p=bpc-157,tb-500,ghk-cu,ipamorelin,cjc-1295,tesamorelin",
  );
  await expect(page.locator(CyclePlanner.states.disabled)).toBeDisabled();
});

test("search exposes loading and failure states while keeping the query", async ({
  page,
}) => {
  await page.goto("/methodology");
  await page.waitForLoadState("networkidle");
  let release!: () => void;
  const hold = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route("**/_next/static/chunks/*.js*", async (route) => {
    await hold;
    await route.abort();
  });
  try {
    await page.locator(SearchDialog.states.default).click();
    await expect(page.locator(SearchDialog.states.empty)).toBeVisible();
    await page.getByRole("searchbox").fill("oxytocin");
    await expect(page.locator(SearchDialog.states.loading)).toContainText(
      "Loading",
    );
  } finally {
    release();
  }
  await expect(page.locator(SearchDialog.states.error)).toContainText(
    "full results",
  );
  await expect(page.getByRole("searchbox")).toHaveValue("oxytocin");
});
