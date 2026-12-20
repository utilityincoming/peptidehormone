import { expect, test } from "@playwright/test";

test("generated pairs identify their source and link to relevant editorials", async ({ page }) => {
  await page.goto("/compare/retatrutide-vs-tirzepatide");
  await expect(page.getByText("Comparison with trial evidence", {exact:true})).toBeVisible();
  const editorial = page.getByRole("link", { name: /Related editorial · Semaglutide vs Tirzepatide/i });
  await expect(editorial).toHaveAttribute("href", "/compare/semaglutide-vs-tirzepatide");
  await editorial.click();
  await expect(page.locator("h1")).toContainText("Semaglutide");
  await expect(page.locator(".compare-origin")).toHaveCount(0);
  await page.goto("/compare/amylin-vs-eloralintide");
  await expect(page.locator(".compare-origin")).toHaveText("Auto-generated comparison");
});

test("a keyboard reader can widen profile prose with JavaScript disabled", async ({ browser, baseURL }) => {
  const context = await browser.newContext({javaScriptEnabled: false, baseURL, viewport: {width:1280, height:900}});
  try {
    const page = await context.newPage();
    await page.goto("/hormones/oxytocin");
    const prose = page.locator(".profile-reading .article-prose").first();
    const width = () => prose.evaluate(el => el.getBoundingClientRect().width);
    await page.evaluate(() => document.fonts.ready);
    const standard = await width();
    await expect(page.getByRole("group", {name:"Reading width"}).locator("legend")).toBeVisible();
    await page.getByRole("radio", {name:"Standard"}).focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("radio", {name:"Wide"})).toBeChecked();
    expect(await width()).toBeGreaterThan(standard);
    await page.keyboard.press("ArrowLeft");
    expect(await width()).toBe(standard);
  } finally {
    await context.close();
  }
});

test("hidden catalog receptors stay in the metadata rank", async ({ page }) => {
  await page.goto("/catalog");
  const card = page.locator(".catalog-card", { has: page.getByRole("link", { name: /^Somatostatin/ }) });
  const more = card.locator(".receptor-more");
  await expect(more).toBeVisible();
  await expect(more.locator("summary")).toHaveText("+3 more");
  await more.locator("summary").click();
  await expect(more).toContainText("SSTR3");
  await expect(more).toContainText("SSTR5");
  await expect(page).toHaveURL(/\/catalog$/);
});

test("the monograph keeps the sequence rail off the catalog card", async ({ page }) => {
  await page.goto("/hormones/oxytocin");
  await expect(page.locator(":is(.signal-plate, #sequence-to-signal) :is(.sequence-anchor, .sequence-rail)").first()).toBeVisible();
});

test("the catalog index shows twelve hairline rows with a sticky header", async ({ page }) => {
  await page.goto("/catalog");
  const index = page.locator(".catalog-index");
  for (const width of [320, 768, 1280, 1920]) {
    await page.setViewportSize({width, height:900});
    const metrics = await index.evaluate((el) => {
      const row = el.querySelector("tbody tr");
      const head = el.querySelector("thead th");
      const rowH = row ? row.getBoundingClientRect().height : 0;
      const headH = head ? head.getBoundingClientRect().height : 0;
      // Cells must sit side by side in a row and stay inside it, not stack and spill.
      const cells = row ? [...row.querySelectorAll("td")].map((td) => td.getBoundingClientRect()) : [];
      const top = row ? row.getBoundingClientRect().top : 0;
      return {
        display: row ? getComputedStyle(row).display : "",
        pinned: row ? getComputedStyle(row.querySelector("td")!).position : "",
        sameLine: cells.every((c) => Math.abs(c.top - top) < 1 && c.bottom <= top + rowH + 1),
        // Evidence sits next to the name, inside the frame before any sideways scroll.
        evidenceHead: el.querySelectorAll("thead th")[1]?.textContent?.trim() ?? "",
        evidenceInView: cells[1] ? cells[1].right <= el.getBoundingClientRect().right + 1 : false,
        visible: Math.floor((el.clientHeight - headH) / rowH),
        sticky: head ? getComputedStyle(head).position : "",
        pageOverflow: document.documentElement.scrollWidth,
      };
    });
    expect(metrics.display).toBe("table-row");
    expect(metrics.sameLine).toBe(true);
    expect(metrics.pinned).toBe("sticky");
    expect(metrics.evidenceHead).toBe("Evidence");
    expect(metrics.evidenceInView).toBe(true);
    expect(metrics.visible).toBe(12);
    expect(metrics.sticky).toBe("sticky");
    expect(metrics.pageOverflow).toBe(width);
  }
});

test("tier text stays legible across both palettes and simulated color vision", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "The same badge palette is shared across viewports.");
  for (const theme of ["light", "dark"] as const) {
    await page.emulateMedia({colorScheme: theme});
    for (const [path, selector, count] of [["/catalog", ".catalog-card .compound-tier", 5], ["/methodology", "[data-claim-tier]", 6]] as const) {
      await page.goto(path);
      const measurements = await page.locator(selector).evaluateAll(badges => {
        const canvas = document.createElement("canvas").getContext("2d", {willReadFrequently:true})!;
        function paint(color: string) {
          canvas.fillStyle = color;
          canvas.fillRect(0,0,1,1);
          return Array.from(canvas.getImageData(0,0,1,1).data).slice(0,3).map(byte => {
            const c = byte / 255;
            return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
          });
        }
        // Machado et al. (2009), severity 1.0, applied to linear-light sRGB.
        const matrices = {
          typical:[[1,0,0],[0,1,0],[0,0,1]],
          protanopia:[[.152286,1.052583,-.204868],[.114503,.786281,.099216],[-.003882,-.048116,1.051998]],
          deuteranopia:[[.367322,.860646,-.227968],[.280085,.672501,.047413],[-.011820,.042940,.968881]],
        };
        return badges.map(el => {
          const layers: string[] = [];
          for (let p: Element | null = el; p; p = p.parentElement) layers.unshift(getComputedStyle(p).backgroundColor);
          paint("white");
          layers.forEach(paint);
          const bg = paint("transparent");
          const fg = paint(getComputedStyle(el).color);
          const ratios = Object.entries(matrices).map(([vision, matrix]) => {
            const lum = (rgb: number[]) => matrix.reduce((sum, row, i) => {
              const linear = row.reduce((value, coeff, j) => value + coeff * rgb[j], 0);
              return sum + Math.max(0, Math.min(1, linear)) * [.2126,.7152,.0722][i];
            }, 0);
            const a = lum(bg), b = lum(fg);
            return {vision, ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
          });
          return {grade:el.getAttribute("data-claim-tier") ?? el.textContent, ratios};
        });
      });
      expect(new Set(measurements.map(m => m.grade)).size).toBe(count);
      for (const {grade, ratios} of measurements) for (const {vision, ratio} of ratios) {
        expect(ratio, `${theme} ${grade} ${vision}`).toBeGreaterThanOrEqual(4.5);
      }
      await info.attach(theme + path.replace("/", "-") + "-contrast.json", {
        body:JSON.stringify(measurements), contentType:"application/json",
      });
    }
  }
});

test("family analog cards keep molecule names and evidence badges inside the card", async ({ page }) => {
  await page.goto("/families/incretins-metabolic");
  await page.evaluate(() => document.fonts.ready);
  const cards = page.getByRole("heading", { name: "Analogs & therapeutics" })
    .locator("..").getByRole("link");
  await expect(cards.first()).toBeVisible();
  for (const width of [320, 768, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await cards.evaluateAll(links => links.filter(link => {
      const bounds = link.getBoundingClientRect();
      return Array.from(link.querySelectorAll("span")).some(label => {
        const rect = label.getBoundingClientRect();
        return rect.left < bounds.left - 1 || rect.right > bounds.right + 1;
      });
    }).map(link => link.getAttribute("href")));
    expect(overflow, `card labels at ${width}px`).toEqual([]);
  }
});

test("homepage half-life readouts fit their molecule cards", async ({ page }) => {
  await page.goto("/");
  const timeline = page.getByRole("list").filter({
    has: page.getByRole("link", { name: /Native GLP-1/ }),
  });
  const cards = timeline.getByRole("link");
  await expect(cards).toHaveCount(4);
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 768, 1280, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await cards.evaluateAll(links => links
      .filter(link => link.scrollWidth > link.clientWidth + 1)
      .map(link => link.getAttribute("href")));
    expect(overflow, `half-life readouts at ${width}px`).toEqual([]);
  }
});

test("insight cards keep their cover, summary, and keyboard affordance across breakpoints", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/insights");
  const card = page.locator(".insight-card").first();
  const title = card.getByRole("heading", { level: 2 });
  const link = card.getByRole("link");
  await expect(link).toHaveAccessibleName(await title.innerText());
  const summary = title.locator("+ p");
  for (const text of await page.locator(".insight-card h2 + p").allInnerTexts()) expect(text.trim().split(/\s+/).length).toBeLessThanOrEqual(22);

  for (const [width, columns] of [[320, 1], [768, 2], [1280, 3]]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await card.evaluate(link => getComputedStyle(link.closest("ul")!).gridTemplateColumns.split(" ").length)).toBe(columns);
    await expect(summary).toBeVisible();
  }
  await link.focus();
  await expect(title).toHaveCSS("text-decoration-line", "underline");
  await expect(card.locator(".insight-cover")).toHaveCSS("transform", "none");
});
