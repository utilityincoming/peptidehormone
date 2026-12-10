import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { HORMONES } from "./hormones";
import { NOTED_SLUGS, supplierNote } from "./supplier-notes";

test("every lot-check note belongs to a catalog molecule with a research-use status line", () => {
  for (const slug of NOTED_SLUGS) {
    const hormone = HORMONES.find((h) => h.slug === slug);
    assert.ok(hormone, slug);
    assert.ok(hormone.availability?.trim(), slug);
  }
  for (const hormone of HORMONES) {
    if (hormone.availability) assert.ok(supplierNote(hormone), hormone.slug);
  }
});

test("lot-check notes are editorial: no destination, no sales language", () => {
  for (const slug of NOTED_SLUGS) {
    const note = supplierNote({ slug })!;
    const keys = Object.keys(note).sort();
    assert.ok(["bridge", "gap"].every((k) => keys.includes(k)), slug);
    assert.ok(keys.every((k) => ["bridge", "check", "gap"].includes(k)), slug);
    for (const copy of Object.values(note) as string[]) {
      assert.doesNotMatch(copy, /https?:|!|\b(?:you|your|yours|yourself|best|most|buy now)\b/i, slug);
    }
  }
});

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : /\.(tsx?|mjs)$/.test(name) ? [path] : [];
  });
}

test("no source file carries an affiliate URL, referral code, or sponsored rel", () => {
  for (const path of files("src")) {
    if (path.endsWith(".test.ts") || path.endsWith("blocked-hosts.ts")) continue;
    const source = readFileSync(path, "utf8");
    assert.doesNotMatch(source, /AMERICANPEPTIDE|utm_source=affiliate|peptira\.com\/r\/|rel="sponsored|"sponsored /, path);
    assert.doesNotMatch(source, /https?:\/\/(?:www\.)?(?:aminoclub|peptira)\.com/i, path);
  }
});
