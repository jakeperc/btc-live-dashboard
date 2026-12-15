// Save the Headlines feeds into the deployed site, so the page has a recent
// copy when rss2json fails in a reader's browser.
//
// Why: rss2json sits behind Cloudflare. For some visitors it answers with a
// bot challenge instead of JSON, and the browser drops it (no CORS header).
// That happened on 2026-10-24 and left the Headlines tab on its hand-curated
// list. A server-side fetch is not subject to CORS, so the deploy workflow
// runs this script every few hours and ships the result as
// dist/news-snapshot.json. The page still asks rss2json first.
//
// What it keeps: title, link, publication time and categories. Never the
// article text: the page links out, it does not republish.
//
// Usage: node scripts/snapshot-news.mjs <output.json>
// Exits 0 even when every feed fails (the file then says so, and the page
// falls back to its curated list); exits 1 only on a usage or write error.

import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { NEWS_FEEDS } from "../src/data/market-news.js";

const RSS2JSON = "https://api.rss2json.com/v1/api.json?rss_url=";
const TIMEOUT_MS = 15000;
const MAX_ITEMS = 20;
const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

// rss2json's pubDate form: "YYYY-MM-DD HH:MM:SS", in UTC. The page parses that.
export const toRss2jsonDate = (raw) => {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 19).replace("T", " ");
};

const decodeXml = (s) =>
  s
    .replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, "$1")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&amp;/g, "&")
    .trim();

const tag = (block, name) => {
  const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`));
  return m ? decodeXml(m[1].trim()) : "";
};

// Minimal RSS 2.0 reader: enough for the three feeds we use, no dependency.
export const parseRss = (xml) => {
  const items = [];
  for (const m of xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/g)) {
    const block = m[1];
    const categories = [...block.matchAll(/<category\b[^>]*>([\s\S]*?)<\/category>/g)]
      .map((c) => decodeXml(c[1].trim()))
      .filter(Boolean);
    const item = {
      title: tag(block, "title"),
      link: tag(block, "link"),
      pubDate: toRss2jsonDate(tag(block, "pubDate")),
      categories,
    };
    if (item.title && item.link) items.push(item);
  }
  return items;
};

const slim = (it) => ({
  title: String(it.title || ""),
  link: String(it.link || ""),
  pubDate: String(it.pubDate || ""),
  categories: Array.isArray(it.categories) ? it.categories.map(String) : [],
});

const get = async (url) => {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "application/json, application/rss+xml, application/xml;q=0.9, */*;q=0.8" },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
};

const viaRss2json = async (feed) => {
  const j = JSON.parse(await get(RSS2JSON + encodeURIComponent(feed.url)));
  if (j.status !== "ok" || !Array.isArray(j.items) || j.items.length === 0) throw new Error(`rss2json status ${j.status}`);
  return j.items.map(slim);
};

const viaDirect = async (feed) => {
  const items = parseRss(await get(feed.url));
  if (items.length === 0) throw new Error("no items in the feed");
  return items.map(slim);
};

const snapshotFeed = async (feed) => {
  const errors = [];
  for (const [via, fn] of [["rss2json", viaRss2json], ["direct", viaDirect]]) {
    try {
      const items = (await fn(feed)).filter((it) => it.title && it.link).slice(0, MAX_ITEMS);
      return { source: feed.source, url: feed.url, ok: true, via, items };
    } catch (e) {
      errors.push(`${via}: ${e.message}`);
    }
  }
  return { source: feed.source, url: feed.url, ok: false, error: errors.join("; "), items: [] };
};

const main = async () => {
  const out = process.argv[2];
  if (!out) {
    console.error("usage: node scripts/snapshot-news.mjs <output.json>");
    process.exit(1);
  }
  const feeds = await Promise.all(NEWS_FEEDS.map(snapshotFeed));
  const snapshot = { generatedAt: new Date().toISOString(), feeds };
  writeFileSync(out, JSON.stringify(snapshot) + "\n");
  for (const f of feeds) {
    console.log(f.ok ? `${f.source}: ${f.items.length} items via ${f.via}` : `${f.source}: FAILED (${f.error})`);
  }
  const okCount = feeds.filter((f) => f.ok).length;
  console.log(`news snapshot: ${okCount}/${feeds.length} feeds saved to ${out}`);
  if (okCount === 0) console.log("::warning::News snapshot saved no feeds; the page will use its curated headlines if rss2json also fails.");
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
