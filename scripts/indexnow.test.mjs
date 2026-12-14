import { test } from "node:test";
import assert from "node:assert/strict";
import { fingerprint } from "./indexnow-snapshot.mjs";
import { changedUrls } from "./ping-indexnow.mjs";

const html = '<title>A</title><main class="v1"><a href="/a">Record</a></main><script nonce="v1">v1</script>';
const hash = fingerprint(html);

test("ignore rebuild noise, retain search and editorial changes", () => {
  assert.equal(hash, fingerprint(html.replaceAll("v1", "v2")));
  for (const token of ["A", "/a", "Record"]) assert.notEqual(hash, fingerprint(html.replace(token, "different")));
  assert.notEqual(hash, fingerprint(html + '<script type="application/ld+json">{"name":"A"}</script>'));
  assert.throws(() => fingerprint("<h1>Error</h1>"));
});

test("submit only new or changed live paths, including a no-op", () => {
  const previous = { a: hash, b: hash, retired: hash };
  const next = { a: hash, b: fingerprint("<main>Updated</main>"), c: hash };
  assert.deepEqual(changedUrls(["a","b","c"], previous, next), ["b","c"]);
  assert.deepEqual(changedUrls(["a","b","c"], next, next), []);
  assert.throws(() => changedUrls(["a"], {}, next));
  assert.throws(() => changedUrls(["a"], previous, next));
});
