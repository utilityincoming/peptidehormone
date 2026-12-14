// Fingerprint public content in a local production build. Ignore React Flight,
// CSP nonces, generated classes and asset fingerprints that change on rebuild.
import { createHash } from "node:crypto";
import { writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";
import { pathToFileURL } from "node:url";
import parser from "next/dist/compiled/node-html-parser/index.js";

export function fingerprint(html) {
  const doc = parser.parse(html);
  const schema = doc.querySelectorAll('script[type="application/ld+json"]').map(s => JSON.parse(s.rawText));
  doc.querySelectorAll("script,style").forEach(s => s.remove());
  const main = doc.querySelector("main");
  if (!main) throw new Error("Missing main element");
  const content = [
    doc.querySelector("title")?.text,
    ...doc.querySelectorAll('meta[name=description], meta[name=robots], link[rel=canonical]')
      .map(el => el.getAttribute("content") ?? el.getAttribute("href")),
    schema,
    main.text.replace(/\s+/g, " ").trim(),
    main.querySelectorAll("a,img,h1,h2,h3,h4").map(el => [
      el.tagName, el.getAttribute("href"), el.getAttribute("alt"), el.text.trim(),
    ]),
  ];
  return createHash("sha256").update(JSON.stringify(content)).digest("hex");
}

async function read(url) {
  // A local Next server can close a pooled connection during a long render.
  for (let attempt = 0; ; attempt++) {
    try {
      const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error(`${url}: ${response.status}`);
      return await response.text();
    } catch (error) {
      const transient = error.name === "TimeoutError" ||
        ["ECONNRESET", "UND_ERR_SOCKET"].includes(error.cause?.code);
      if (!transient || attempt >= 2) throw new Error(`Cannot snapshot ${url}`, { cause: error });
      await delay(500 * (attempt + 1));
    }
  }
}

export async function snapshot(origin) {
  const xml = await read(origin + "/sitemap.xml");
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  if (!urls.length) throw new Error("Empty sitemap");
  const hashes = {};
  const queue = urls.values();
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (const url of queue) {
      const { pathname, search } = new URL(url);
      hashes[url] = fingerprint(await read(origin + pathname + search));
    }
  }));
  return hashes;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const hashes = await snapshot(process.argv[2]);
  await writeFile(process.argv[3], JSON.stringify(hashes, Object.keys(hashes).sort(), 2));
  console.log("Pages fingerprinted:", Object.keys(hashes).length);
}
