import { expect, test } from "@playwright/test";

test("mobile PK cards share the same filtered table and picker", async ({page}) => {
  await page.setViewportSize({width:320,height:740});
  await page.goto("/tools/half-life#pk");
  const region = page.getByRole("region",{name:"Half-life evidence"});
  expect(await region.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  await region.getByRole("button",{name:"Compare Glucagon with…",exact:true}).click();
  await expect(page.locator("#pk-picker")).toBeFocused();
  await page.locator("#pk-picker").selectOption("gip");
  await page.reload();
  await expect(region.getByRole("rowheader")).toHaveText(["Glucagon","Glucose-dependent insulinotropic polypeptide"]);
  await expect(region.locator("details > summary")).toHaveText(["Study context","Study context"]);
});
