// Offline tests for the news snapshot: the RSS reader, the date form, and the
// page-side merge that decides between live feeds, the saved copy and the
// curated list. No network.
import { parseRss, toRss2jsonDate } from "./snapshot-news.mjs";
import { mergeWithSnapshot, SNAPSHOT_MAX_AGE_MS } from "../src/lib/news-snapshot.js";

let pass = 0, fail = 0;
const eq = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  ok ? pass++ : fail++;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : `\n     got  ${JSON.stringify(got)}\n     want ${JSON.stringify(want)}`}`);
};

const xml = `<?xml version="1.0"?><rss><channel><title>Feed</title>
<item><title><![CDATA[Bitcoin &amp; the Fed: a test]]></title><link>https://example.com/a</link>
<pubDate>Tue, 15 Dec 2026 07:49:13 +0000</pubDate><category><![CDATA[Markets]]></category><category>Bitcoin</category>
<description>Long article text that must not be kept</description></item>
<item><title>No link, dropped</title></item>
<item><title>Second</title><link>https://example.com/b</link><pubDate>not a date</pubDate></item>
</channel></rss>`;

eq("parseRss keeps title, link, date, categories only", parseRss(xml), [
  { title: "Bitcoin & the Fed: a test", link: "https://example.com/a", pubDate: "2026-12-15 07:49:13", categories: ["Markets", "Bitcoin"] },
  { title: "Second", link: "https://example.com/b", pubDate: "", categories: [] },
]);
eq("toRss2jsonDate converts an offset to UTC", toRss2jsonDate("Tue, 15 Dec 2026 02:49:13 -0500"), "2026-12-15 07:49:13");

const FEEDS = [{ source: "A" }, { source: "B" }];
const now = Date.parse("2026-12-15T12:00:00Z");
const item = (t) => ({ title: t, link: "https://example.com/" + t, pubDate: "2026-12-15 10:00:00", categories: [] });
const snap = (ageMs, okA = true, okB = true) => ({
  generatedAt: new Date(now - ageMs).toISOString(),
  feeds: [
    { source: "A", ok: okA, items: okA ? [item("a1")] : [] },
    { source: "B", ok: okB, items: okB ? [item("b1")] : [] },
  ],
});

eq("all live: snapshot unused",
  mergeWithSnapshot(FEEDS, [[item("live-a")], [item("live-b")]], snap(3600e3), now).mode, "live");
{
  const r = mergeWithSnapshot(FEEDS, [[item("live-a")], null], snap(3600e3), now);
  eq("one feed down: filled from snapshot", [r.mode, r.perFeed[1].map((i) => i.title), r.savedSources], ["mixed", ["b1"], ["B"]]);
}
{
  const r = mergeWithSnapshot(FEEDS, [null, null], snap(2 * 3600e3), now);
  eq("all down, fresh snapshot: saved copy with its age", [r.mode, r.savedAt, r.perFeed.flat().length], ["snapshot", now - 2 * 3600e3, 2]);
}
eq("all down, stale snapshot: nothing (curated list takes over)",
  mergeWithSnapshot(FEEDS, [null, null], snap(SNAPSHOT_MAX_AGE_MS + 1), now).mode, "none");
eq("all down, no snapshot file: nothing",
  mergeWithSnapshot(FEEDS, [null, null], null, now).mode, "none");
eq("one down, snapshot lacks that feed: live only",
  mergeWithSnapshot(FEEDS, [[item("live-a")], null], snap(3600e3, true, false), now).mode, "live");
eq("future-dated snapshot is not trusted",
  mergeWithSnapshot(FEEDS, [null, null], snap(-3600e3), now).mode, "none");
eq("malformed snapshot is ignored",
  mergeWithSnapshot(FEEDS, [null, null], { generatedAt: "x", feeds: "nope" }, now).mode, "none");

console.log(`\n${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
