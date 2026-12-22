/**
 * Saves the list of every public video of the channel in src/data/youtube.json.
 *
 *     npm run videos
 *
 * YouTube's feed only carries the latest 15 uploads, so the full list is read from the channel's own
 * pages (videos, live, shorts). The nightly build adds newer uploads by itself; run this again now and
 * then to refresh the saved list. Behind a proxy: NODE_USE_ENV_PROXY=1 npm run videos
 */
import { readFile, writeFile } from 'node:fs/promises';

const OUT = new URL('../src/data/youtube.json', import.meta.url);
const site = await readFile(new URL('../src/config/site.ts', import.meta.url), 'utf8');
const CHANNEL = site.match(/youtube: '(https:\/\/www\.youtube\.com\/@[^']+)'/)[1];
const headers = { 'accept-language': 'hi-IN,hi;q=0.9,en;q=0.8', cookie: 'SOCS=CAI' };

const get = async (url, init = {}) => {
  const r = await fetch(url, { ...init, headers: { ...headers, ...init.headers }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r;
};

/** Every object stored under one of the given keys, in page order. */
function* find(node, keys) {
  if (!node || typeof node !== 'object') return;
  for (const [k, v] of Object.entries(node)) {
    if (keys.includes(k)) yield [k, v];
    else yield* find(v, keys);
  }
}
const text = (t) => t?.content ?? t?.simpleText ?? t?.runs?.map((r) => r.text).join('') ?? '';
const LENGTH = /^\d{1,2}(:\d{2}){1,2}$/;

function read([key, v]) {
  if (key === 'videoRenderer') return { id: v.videoId, title: text(v.title), length: text(v.lengthText) };
  if (key === 'shortsLockupViewModel')
    return { id: JSON.stringify(v).match(/"videoId":"([\w-]{11})"/)?.[1], title: text(v.overlayMetadata?.primaryText) };
  if (key === 'reelItemRenderer') return { id: v.videoId, title: text(v.headline) };
  const badge = [...find(v, ['text'])].map(([, x]) => x).find((x) => typeof x === 'string' && LENGTH.test(x));
  return { id: v.contentId, title: text(v.metadata?.lockupMetadataViewModel?.title), length: badge };
}

async function tab(name) {
  const html = await (await get(`${CHANNEL}/${name}`)).text();
  const json = html.match(/var ytInitialData = (\{.*?\});<\/script>/s)?.[1];
  if (!json) throw new Error(`no data on the ${name} page`);
  let data = JSON.parse(json);
  const channel = data.metadata?.channelMetadataRenderer?.externalId;
  // a channel without this tab is sent to its home page, which only shows a selection
  const open = [...find(data, ['tabRenderer'])].map(([, t]) => t).find((t) => t.selected);
  const url = open?.endpoint?.commandMetadata?.webCommandMetadata?.url ?? '';
  if (!url.endsWith(`/${name}`)) return { channel, list: [] };
  const version = html.match(/"INNERTUBE_CLIENT_VERSION":"([^"]+)"/)?.[1];
  const list = [];
  let node = open;
  while (node) {
    for (const hit of find(node, ['videoRenderer', 'lockupViewModel', 'shortsLockupViewModel', 'reelItemRenderer'])) {
      const v = read(hit);
      if (/^[\w-]{11}$/.test(v.id ?? '') && v.title) list.push({ ...v, tab: name === 'streams' ? 'live' : name === 'shorts' ? 'short' : 'videos' });
    }
    const more = [...find(node, ['continuationItemRenderer'])].at(-1)?.[1];
    const token = more && [...find(more, ['continuationCommand'])][0]?.[1]?.token;
    if (!token) break;
    const r = await get('https://www.youtube.com/youtubei/v1/browse?prettyPrint=false', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ context: { client: { clientName: 'WEB', clientVersion: version, hl: 'hi', gl: 'IN' } }, continuation: token }),
    });
    node = (await r.json()).onResponseReceivedActions;
  }
  return { channel, list };
}

const tabs = await Promise.all(['videos', 'streams', 'shorts'].map(tab));
const channel = tabs[0].channel;
const all = [...new Map(tabs.flatMap((t) => t.list).map((v) => [v.id, v])).values()];
if (!all.length) throw new Error('no videos found; the saved list was left as it is');

// The list pages say "2 months ago"; exact days come from the feed, and stay once they are saved.
// `name` (a corrected title) and `kind` are written by hand in the JSON and are kept as well.
const old = JSON.parse(await readFile(OUT, 'utf8').catch(() => '{"videos":[]}'));
const known = new Map(old.videos.map((v) => [v.id, v]));
const feed = await (await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${channel}`)).text();
const dates = new Map([...feed.matchAll(/<yt:videoId>([\w-]{11})<[\s\S]*?<published>(\d{4}-\d{2}-\d{2})/g)].map((m) => [m[1], m[2]]));

const videos = all.map(({ id, title, length, tab }) => {
  const { date = dates.get(id), name, kind } = known.get(id) ?? {};
  return { id, title: title.trim(), ...(name && { name }), ...(kind && { kind }), ...(date && { date }), ...(length && { length }), ...(tab !== 'videos' && { tab }) };
});
await writeFile(OUT, `{\n  "channel": "${channel}",\n  "videos": [\n${videos.map((v) => `    ${JSON.stringify(v)}`).join(',\n')}\n  ]\n}\n`);
console.log(`${videos.length} videos of ${channel}: ${tabs.map((t) => t.list.length).join(' + ')} (videos, live, shorts), ${videos.filter((v) => v.date).length} with a date`);
