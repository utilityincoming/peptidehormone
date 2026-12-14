#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export function changedUrls(urls, before, after) {
  if (!before || !Object.keys(before).length) throw new Error("Missing baseline");
  if (Object.keys(after).length !== urls.length ||
      urls.some(url => !Object.hasOwn(after, url) || !/^[a-f0-9]{64}$/.test(after[url]))) {
    throw new Error("Deployed sitemap differs from the candidate snapshot");
  }
  return urls.filter(url => before[url] !== after[url]);
}

const SITE_URL = (process.env.SITE_URL ?? "https://peptidehormone.com").replace(/\/+$/, "");
const KEY = process.env.INDEXNOW_KEY ?? "19dc04ce072747bd87d8ae51743928f5";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const BATCH = 10_000; // protocol maximum per POST
const DRY_RUN = process.argv.includes("--dry-run");

const host = new URL(SITE_URL).host;

async function fetchText(url) {
  const res = await fetch(url, { headers: { "user-agent": "peptidehormone-indexnow/1.0" } });
  if (!res.ok) throw new Error(`${url} → HTTP ${res.status}`);
  return res.text();
}

/** Collect <loc> values, following sitemap index files one level deep. */
async function sitemapUrls(url) {
  const xml = await fetchText(url);
  const locs = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
  if (/<sitemapindex[\s>]/.test(xml)) {
    const nested = await Promise.all(locs.map(sitemapUrls));
    return nested.flat();
  }
  return locs;
}

async function main() {
  // Confirm the key file is live before submitting; a mismatch makes every
  // submission silently worthless.
  const keyUrl = `${SITE_URL}/${KEY}.txt`;
  const served = (await fetchText(keyUrl)).trim();
  if (served !== KEY) throw new Error(`Key file at ${keyUrl} does not match INDEXNOW_KEY`);

  const all = await sitemapUrls(`${SITE_URL}/sitemap.xml`);
  const live = [...new Set(all)].filter((u) => {
    try { return new URL(u).host === host; } catch { return false; }
  });
  if (live.length === 0) throw new Error("Sitemap yielded no URLs for this host");
  const full = process.argv.includes("--full");
  const files = process.argv.slice(2).filter(arg => !arg.startsWith("--"));
  if (!full && files.length !== 2) throw new Error("Expected previous.json current.json or explicit --full");
  const load = async path => JSON.parse(await readFile(path, "utf8"));
  const urls = full ? live : changedUrls(live, await load(files[0]), await load(files[1]));
  console.log(`IndexNow: ${urls.length} of ${live.length} URLs on ${host} (${full ? "full" : "changed"})`);

  if (DRY_RUN) {
    console.log("Dry run — not submitting. First few:");
    for (const u of urls.slice(0, 5)) console.log(`  ${u}`);
    return;
  }

  for (let i = 0; i < urls.length; i += BATCH) {
    const urlList = urls.slice(i, i + BATCH);
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key: KEY, keyLocation: keyUrl, urlList }),
    });
    // 200 = ok, 202 = accepted pending key validation. Anything else is a problem.
    const label = `batch ${i / BATCH + 1} (${urlList.length} URLs)`;
    if (res.status === 200 || res.status === 202) {
      console.log(`  ✔ ${label}: HTTP ${res.status}`);
    } else {
      const body = (await res.text()).slice(0, 300);
      throw new Error(`${label}: HTTP ${res.status} ${body}`);
    }
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main().catch((err) => {
  console.error(`✖ IndexNow ping failed: ${err.message}`);
  process.exit(1);
});
