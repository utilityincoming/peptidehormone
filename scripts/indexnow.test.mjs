import { test } from "node:test";
import assert from "node:assert/strict";
import { fingerprint } from "./indexnow-snapshot.mjs";
import { changedUrls, liveUrls } from "./ping-indexnow.mjs";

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

const site = "https://peptidehormone.com";
const canonical = site + "/sitemap.xml";
const alias = "https://peptidehormone.vercel.app/sitemap.xml";

test("only a production root 403 uses the live alias, retaining canonical URLs and change checks", async t => {
  const calls = [];
  t.mock.method(globalThis, "fetch", async url => {
    calls.push(url);
    if (url === canonical) return new Response(null, { status: 403 });
    return new Response(`<urlset><loc>${site}</loc><loc>${site}/catalog</loc><loc>${alias}</loc></urlset>`);
  });
  const live = await liveUrls(site);
  assert.deepEqual(calls, [canonical, alias]);
  assert.deepEqual(live, [site, site + "/catalog"]);
  const next = Object.fromEntries(live.map(url => [url, hash]));
  assert.deepEqual(changedUrls(live, { [site]: hash }, next), [site + "/catalog"]);
  assert.throws(() => changedUrls(live, next, { [site]: hash }), /differs/);
});

test("healthy responses stay canonical and other errors fail closed", async t => {
  const calls = [];
  let status = 200;
  t.mock.method(globalThis, "fetch", async url => {
    calls.push(url);
    return new Response(`<urlset><loc>${site}</loc></urlset>`, { status });
  });
  assert.deepEqual(await liveUrls(site), [site]);
  status = 500;
  await assert.rejects(liveUrls(site), /HTTP 500/);
  status = 403;
  await assert.rejects(liveUrls("https://example.org"), /HTTP 403/);
  await assert.rejects(liveUrls(site), /HTTP 403/);
  assert.deepEqual(calls, [canonical, canonical, "https://example.org/sitemap.xml", canonical, alias]);
});
