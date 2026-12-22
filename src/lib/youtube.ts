import { SITE } from '@/config/site';
import archive from '@/data/youtube.json';
import { SERIES, type Video } from '@/data/videos';
import { formatDate, type L10n } from '@/i18n';

const id: string = SITE.social.youtubeChannelId;

export const youtubeUrl = SITE.social.youtube;

/** YouTube keeps every upload of channel UCabc in the playlist UUabc. */
export const playAllUrl = `https://www.youtube.com/playlist?list=UU${id.slice(2)}`;

const unescape = (s: string) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

/** The part of a YouTube title that names the video: no hashtags, emoji or "Shri Ravi Ji Maharaj" endings. */
export function cleanTitle(raw: string): string {
  const parts = raw
    .replace(/[#@]\S+/g, ' ')
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{1F3FB}-\u{1F3FF}\\]/gu, ' ')
    .split(/\s*(?:\|+|\/\/)\s*/)
    .map((p) =>
      p
        .replace(/^सुनिए\s+/, '')
        .replace(/\s*(के श्रीमुख से|मेरे राम समदर्शी( जी)?( महाराज)?|(श्री )?रवि ?(जी )?समदर्शी( जी)?( महाराज)?( जी)?)\s*$/, '')
        .replace(/\s+/g, ' ')
        .replace(/^[\s,.:_-]+|[\s,.:_-]+$/g, ''),
    )
    .filter(Boolean);
  return parts[0] || raw.trim();
}

const dayOf = (raw: string) => Number(raw.match(/(?:DAY\s*=?\s*|दिन\s*)0*(\d{1,2})/i)?.[1] ?? 0);
const DATE_ONLY = /^(?:[A-Z][a-z]+ \d{1,2}, \d{4}|\d{1,2} [A-Z][a-z]+ \d{4})$/;
const seconds = (v: Video) => (v.length ?? '0').split(':').reduce((t, x) => t * 60 + Number(x), 0);
const gap = (a: string, b: string) => Math.abs(Date.parse(a) - Date.parse(b)) / 864e5;

/** A new place written the way the channel names its live videos: "… MAHARAJ KATHA - KASGANJ". */
const placeInTitle = (raw: string): L10n | undefined => {
  const p = raw.match(/KATHA\s*-\s*\(?([A-Z][A-Z ]{2,}?)\)?\s*$/)?.[1];
  const name = p && p.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());
  return name ? { hi: name, en: name } : undefined;
};

const seriesOf = (raw: string) => {
  const s = SERIES.find((x) => x.test.test(raw));
  const place = s?.place ?? placeInTitle(raw);
  const n = dayOf(raw);
  return place && n ? { key: String(s?.test ?? place.en), year: s?.year, place, n } : undefined;
};
const isoDay = (raw: string) => new Date(`${raw} 12:00 UTC`).toISOString().slice(0, 10);

/** What the site calls a video. */
function titleOf(raw: string, name?: string): L10n {
  if (name) return { hi: name, en: name };
  if (DATE_ONLY.test(raw)) return { hi: formatDate('hi', isoDay(raw)), en: formatDate('en', isoDay(raw)) };
  const s = seriesOf(raw);
  if (s) return { hi: `${s.place.hi} की कथा, दिन ${s.n}`, en: `Katha in ${s.place.en}, day ${s.n}` };
  const text = cleanTitle(raw);
  return { hi: text, en: text };
}

/** Reads the channel's public Atom feed (its latest 15 uploads). */
export function parseFeed(xml: string): Video[] {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(([, e]) => {
    const vid = e.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
    const title = e.match(/<title>([\s\S]*?)<\/title>/)?.[1];
    const date = e.match(/<published>(\d{4}-\d{2}-\d{2})/)?.[1];
    if (!vid || !title) return [];
    const raw = unescape(title.trim());
    const tab = /youtube\.com\/shorts\//.test(e) ? 'short' : /^\W*LIVE/i.test(raw) ? 'live' : undefined;
    return [{ id: vid, raw, title: titleOf(raw), date, tab } as Video];
  });
}

const saved = (archive.videos as { id: string; title: string; name?: string; [k: string]: unknown }[]).map(
  ({ title, name, ...v }) => ({ ...v, raw: title, title: titleOf(title, name) }) as Video,
);

let feed: Promise<Video[]> | undefined;

/**
 * Every public video of the channel: uploads newer than the saved list (read from YouTube while the
 * site is built), then the saved list, `src/data/youtube.json`. Newest first within each tab.
 */
export function allVideos(): Promise<Video[]> {
  feed ??= (async () => {
    try {
      const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`, { signal: AbortSignal.timeout(10000) });
      return r.ok ? parseFeed(await r.text()) : [];
    } catch {
      return []; // the saved list still shows everything up to its date
    }
  })();
  return feed.then((latest) => [...latest.filter((v) => !saved.some((s) => s.id === v.id)), ...saved]);
}

export interface Series {
  place: L10n;
  /** YYYY-MM or YYYY */
  when?: string;
  days: { n: number; v: Video }[];
}

/** Sorts the videos into the sections of the videos page. */
export function sections(all: Video[]) {
  const series: (Series & { key: string; order: number })[] = [];
  const out = { bhajan: [] as Video[], prasang: [] as Video[], katha: [] as Video[], other: [] as Video[], short: [] as Video[] };
  const old = new Map<string, Video[]>();

  all.forEach((v, i) => {
    if (v.tab === 'short') return void out.short.push(v);
    const s = v.kind ? undefined : seriesOf(v.raw);
    if (s) {
      const { key, place, n, year } = s;
      // the same place again after more than six weeks is another katha
      let g = series.find((x) => x.key === key && !(v.date && x.when && x.when.length === 10 && gap(v.date, x.when) > 45));
      if (!g) series.push((g = { key, place, days: [], order: Infinity, when: year ? String(year) : undefined }));
      g.days.push({ n, v });
      if (v.date && (!g.when || v.date > g.when)) g.when = v.date;
      if (v.tab === 'live') g.order = Math.min(g.order, i);
      return;
    }
    if (DATE_ONLY.test(v.raw)) {
      const day = isoDay(v.raw);
      return void old.set(day, [...(old.get(day) ?? []), v]);
    }
    const plain = v.raw.replace(/#\S+/g, '');
    const kind = v.kind ?? (v.tab === 'live' ? 'katha' : /भजन|bhajan/i.test(plain) ? 'bhajan' : 'prasang');
    out[kind].push(v);
  });

  series.sort((a, b) => a.order - b.order);
  for (const s of series) s.days.sort((a, b) => a.n - b.n || seconds(b.v) - seconds(a.v));
  const latest = all.filter((v) => v.date && v.tab !== 'short').sort((a, b) => b.date!.localeCompare(a.date!)).slice(0, 6);
  return { ...out, series: series as Series[], old: [...old].sort((a, b) => b[0].localeCompare(a[0])), latest };
}
