import { expect, test } from "@playwright/test";
import sharp from "sharp";
import { FAMILIES } from "../../src/lib/families";

test("each family card renders a distinct emblem in the top right", async ({ request }, info) => {
  test.skip(info.project.name !== "desktop", "Cards are rendered on the server.");
  const marks = new Set<string>();
  for (const { slug } of FAMILIES) {
    const response = await request.get(`/families/${slug}/opengraph-image`);
    expect(response.ok(), slug).toBe(true);
    const pixels = await sharp(await response.body())
      .extract({ left: 1076, top: 52, width: 56, height: 56 })
      .greyscale().threshold(170).raw().toBuffer();
    expect(pixels.filter(value => value === 0).length, slug).toBeGreaterThan(120);
    marks.add(pixels.toString("base64"));
  }
  expect(marks.size).toBe(FAMILIES.length);
});
