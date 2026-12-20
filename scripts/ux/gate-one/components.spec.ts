import { expect, test } from "@playwright/test";
import { inspectRing } from "../focus.mjs";
import { build } from "esbuild";
import { PEPTIDES, MAX_PEPTIDES } from "../../../src/lib/cycle-planner";

test("focus rings on paper, dark plates and search inputs", async ({
  page,
}) => {
  for (const scheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    for (const [route, selector] of [
      ["/hormones/oxytocin", ".profile-compare"],
      ["/catalog", ".catalog-links a"],
      ["/insights", "input[type=search]"],
      ["/search", "input[type=search]"],
    ]) {
      await page.goto(route);
      const el = page.locator(selector).first();
      await page.keyboard.press("Tab");
      await el.focus();
      await expect(el).toBeFocused();
      await expect(el).toHaveCSS("outline-style", "solid");
      await expect(el).toHaveCSS("outline-width", "3px");
      await expect(el).toHaveCSS("outline-offset", "2px");
      const measurement = await page.evaluate(inspectRing);
      expect(measurement?.ratio, route + " " + scheme).toBeGreaterThanOrEqual(3);
    }
  }
});

test("sequence residues announce annotations and expose a plain SSR sequence", async ({
  page,
  browser,
  baseURL,
}) => {
  await page.goto("/hormones/oxytocin");
  await page
    .getByText("Inspect sequence and chemical features", { exact: true })
    .click();
  const strip = page.locator(".residue-strip").first();
  const residues = strip.getByRole("button");
  await residues.first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(residues.nth(1)).toBeFocused();
  await page.keyboard.press("End");
  await expect(residues.last()).toBeFocused();
  await page.keyboard.press("Home");
  await expect(residues.first()).toBeFocused();
  await expect(
    page.locator("p[aria-live=polite]").filter({ hasText: /C1/ }).first(),
  ).toContainText(/disulfide/i);
  await page.evaluate(() => (document.documentElement.style.zoom = "2"));
  expect(
    await strip.evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
  ).toBe(true);
  const native = await browser.newPage({ baseURL, javaScriptEnabled: false });
  try {
    await native.goto("/hormones/oxytocin");
    await native
      .getByText("Inspect sequence and chemical features", { exact: true })
      .click();
    await expect(
      native.getByText("CYIQNCPLG", { exact: true }).first(),
    ).toBeVisible();
    await native
      .getByText("All sequence annotations", { exact: true })
      .first()
      .click();
    await expect(
      native
        .locator("details[open]")
        .filter({ hasText: /disulfide/i })
        .first(),
    ).toBeVisible();
  } finally {
    await native.close();
  }
});

test("glossary target names the term, meets touch size and dismisses with Escape", async ({
  page,
}) => {
  await page.goto("/hormones/oxytocin");
  const term = page.locator(".glossary-trigger").first();
  const tip = term.locator("..").getByRole("tooltip", { includeHidden: true });
  await page.keyboard.press("Tab");
  await term.focus();
  await expect(term).toHaveAccessibleName(/\S/);
  await expect(tip).toBeVisible();
  const box = await term.boundingBox();
  expect(box!.width).toBeGreaterThanOrEqual(44);
  expect(box!.height).toBeGreaterThanOrEqual(44);
  await term.press("Escape");
  await expect(tip).toBeHidden();
  await expect(term).toBeFocused();
  await term.press("Tab");
  await term.hover();
  await expect(tip).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(tip).toBeHidden();
  await expect(term).toBeFocused();
});

test("half-life slider supports native stepping, extremes, and unit buttons", async ({
  page,
}) => {
  await page.goto("/tools/half-life?t12=4&unit=h&interval=4");
  const slider = page.getByRole("slider", { name: "Interval in half-lives" });
  await slider.press("Home");
  await expect(slider).toHaveValue("0.25");
  await slider.press("ArrowRight");
  await expect(slider).toHaveValue("0.5");
  await slider.press("End");
  await expect(slider).toHaveAttribute("aria-valuetext", "8 half-lives");
  const hours = page.getByRole("button", { name: "hours", exact: true });
  await hours.focus();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "days", exact: true }),
  ).toBeFocused();
});

test("matrix handles one, two, eight and disjoint receptor sets", async ({
  page,
}) => {
  await page.goto("/tools/compare?ids=oxytocin");
  await expect(page.getByText(/Add a second molecule/)).toBeVisible();
  await page.getByLabel("Add molecule").selectOption("bpc-157");
  await expect(
    page.getByText(/no shared documented receptor action/),
  ).toBeVisible();
  const region = page.getByRole("region", {
    name: "Molecule comparison fields",
  });
  // At phone widths the fields stack beneath each row label.
  expect(await region.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  await expect(region.locator("tbody th").first()).toHaveCSS("position", "static");
  await page.goto(
    "/tools/compare?ids=oxytocin,amylin,ss-31,bpc-157,semaglutide,tirzepatide,retatrutide,tb-500",
  );
  await expect(page.getByRole("button", { name: /^Remove / })).toHaveCount(8);
  await expect(page.getByLabel("Add molecule")).toBeDisabled();

  // At tablet widths all eight columns share a horizontally scrollable table.
  await page.setViewportSize({ width: 768, height: 800 });
  const first = region.locator("tbody th").first();
  await region.focus();
  const start = (await first.boundingBox())!.x;
  await region.press("End");
  expect(await region.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  expect(Math.abs((await first.boundingBox())!.x - start)).toBeLessThan(2);
  await expect(first).not.toHaveCSS("box-shadow", "none");
});

test("planner explains empty, over-capacity, invalid duration and unknown half-life", async ({
  page,
}) => {
  await page.goto("/tools/cycle-planner?g=custom");
  await expect(
    page.getByText(/Open a list above, or add a peptide/),
  ).toBeVisible();
  const ids = Object.keys(PEPTIDES).slice(0, MAX_PEPTIDES + 1);
  await page.goto("/tools/cycle-planner?p=" + ids.join(",") + "&w=-1");
  await expect(page.getByText(/outside the supported range/)).toBeVisible();
  await expect(page.getByText(/places are in use/)).toBeVisible();
  await expect(
    page.getByText("Catalog half-life · Unknown", { exact: true }).first(),
  ).toBeVisible();
});

test("mobile menu contains Tab, locks scroll, dismisses and restores focus", async ({
  page,
}) => {
  await page.goto("/catalog");
  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Site menu" });
  const first = dialog.getByRole("button", { name: "Close menu" });
  await expect(first).toBeFocused();
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  await first.press("Shift+Tab");
  await expect(dialog.getByRole("link").last()).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(first).toBeFocused();
  await first.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
});

test("search exposes empty, no matches, one match and 501 matches", async ({
  page,
}) => {
  const fixture = await build({
    stdin: {
      resolveDir: process.cwd(),
      loader: "tsx",
      sourcefile: "fixture.tsx",
      contents: `
      import {createRoot} from "react-dom/client";
      import {AppRouterContext} from "next/dist/shared/lib/app-router-context.shared-runtime";
      import SearchDialog from "./src/components/SearchDialog";
      import {SEARCH_INDEX} from "./src/lib/search";
      const record=SEARCH_INDEX.find(r=>r.kind==="Hormone");
      for(let i=0;i<501;i++) SEARCH_INDEX.push({...record,id:"sample"+i,title:"Boundary sample "+i});
      createRoot(document.body).render(<AppRouterContext.Provider value={{push(){},prefetch(){}}}><SearchDialog/></AppRouterContext.Provider>);
    `,
    },
    bundle: true,
    write: false,
    jsx: "automatic",
    format: "iife",
    banner: { js: "var process={env:{NODE_ENV:'production'}};" },
    define: { "process.env.NODE_ENV": '"production"' },
  });
  await page.route("**/gate-one-search", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<!doctype html><html lang=en><title>Search fixture</title><body></body></html>",
    }),
  );
  await page.goto("/gate-one-search");
  await page.addScriptTag({ content: fixture.outputFiles[0].text });
  await page.getByRole("button", { name: "Search the reference" }).click();
  await expect(page.getByText("Try a search")).toBeVisible();
  const search = page.getByRole("searchbox");
  await search.fill("zzzznomatches");
  await expect(page.getByRole("status")).toContainText("Try a shorter term");
  await search.fill("Boundary sample 500");
  await expect(page.locator("dialog li")).toHaveCount(1);
  await search.fill("Boundary sample");
  await expect(page.locator(".search-count").first()).toHaveText("501");
  await expect(page.locator("dialog li")).toHaveCount(24);
});

test("search index network failure offers server-rendered results", async ({
  page,
}) => {
  await page.goto("/methodology");
  await page.waitForLoadState("networkidle");
  await page.route("**/_next/static/chunks/*.js*", (route) => route.abort());
  await page.getByRole("button", { name: "Search the reference" }).click();
  await page.getByRole("searchbox").fill("oxytocin");
  await expect(page.getByRole("status")).toContainText(
    "Quick search is unavailable",
  );
  await expect(
    page.getByRole("link", { name: "View full results" }),
  ).toHaveAttribute("href", /q=oxytocin/);
});

test("focus contrast requires a complete opaque halo over patterned surfaces", async ({ page }) => {
  await page.setContent(`
    <style>
      body { background-image: linear-gradient(black, white) }
      button { outline: 3px solid black; outline-offset: 2px }
    </style>
    <button style="box-shadow: 0 0 0 6px white">High contrast</button>
    <button style="box-shadow: 0 0 0 6px black">No contrast</button>
    <button style="box-shadow: 0 0 0 5px white">Too narrow</button>
    <button style="box-shadow: 0 0 0 6px #ffffff80">Translucent</button>
  `);
  for (const [i, ratio] of [21, 1, null, null].entries()) {
    await page.locator("button").nth(i).focus();
    expect((await page.evaluate(inspectRing))?.ratio).toBe(ratio);
  }
});
