// The saved copy of the Headlines feeds (dist/news-snapshot.json, written by
// scripts/snapshot-news.mjs in the deploy workflow every few hours).
//
// The page asks rss2json first. Any feed that fails there is filled from the
// saved copy, if that copy is recent; the page says how old it is. With no
// usable copy, the curated FALLBACK_NEWS list takes over as before.

export const SNAPSHOT_URL = "./news-snapshot.json";

// Older than this, the copy is not shown as "recent" headlines. The workflow
// refreshes it every 3 hours, so a day means several runs in a row failed.
export const SNAPSHOT_MAX_AGE_MS = 24 * 60 * 60 * 1000;

// feeds:    NEWS_FEEDS (each with .source)
// liveRaw:  per feed, an array of rss2json-shaped items, or null if that feed failed live
// snapshot: the parsed news-snapshot.json, or null
// Returns { mode, perFeed, savedAt, savedSources }:
//   mode "live"     every feed that has items came from rss2json
//   mode "mixed"    some feeds live, the failed ones filled from the saved copy
//   mode "snapshot" every feed failed live; all items are from the saved copy
//   mode "none"     nothing live and no usable saved copy
export const mergeWithSnapshot = (feeds, liveRaw, snapshot, now = Date.now()) => {
  const savedAt = snapshot && Date.parse(snapshot.generatedAt);
  const usable =
    snapshot &&
    Array.isArray(snapshot.feeds) &&
    Number.isFinite(savedAt) &&
    savedAt <= now + 5 * 60 * 1000 &&
    now - savedAt <= SNAPSHOT_MAX_AGE_MS;

  const savedSources = [];
  let liveCount = 0;
  const perFeed = feeds.map((feed, i) => {
    const live = liveRaw[i];
    if (live && live.length) {
      liveCount++;
      return live;
    }
    if (!usable) return [];
    const saved = snapshot.feeds.find((f) => f && f.source === feed.source && f.ok && Array.isArray(f.items));
    if (!saved || saved.items.length === 0) return [];
    savedSources.push(feed.source);
    return saved.items;
  });

  const mode = savedSources.length === 0
    ? (liveCount ? "live" : "none")
    : (liveCount ? "mixed" : "snapshot");
  return { mode, perFeed, savedAt: savedSources.length ? savedAt : null, savedSources };
};

// "12 min", "3 h", "1 day": for the Headlines subtitle.
export const formatAge = (ms) => {
  const min = Math.max(0, Math.round(ms / 60000));
  if (min < 60) return `${min} min`;
  const h = Math.round(min / 60);
  if (h < 24) return `${h} h`;
  const d = Math.round(h / 24);
  return `${d} day${d === 1 ? "" : "s"}`;
};
