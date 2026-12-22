import { SITE } from '@/config/site';
import { VIDEOS, type Video } from '@/data/videos';

const id: string = SITE.social.youtubeChannelId;

/** Link to the channel; a YouTube search for its name until the channel id is filled in. */
export const youtubeUrl = id ? `https://www.youtube.com/channel/${id}` : SITE.social.youtube;

/** YouTube keeps every upload of channel UCabc in the playlist UUabc. */
export const uploadsPlaylist = id ? `UU${id.slice(2)}` : '';

const unescape = (s: string) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

/** Reads the channel's public Atom feed (its latest 15 uploads). */
export function parseFeed(xml: string): Video[] {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(([, e]) => {
    const vid = e.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
    const title = e.match(/<title>([\s\S]*?)<\/title>/)?.[1];
    const date = e.match(/<published>(\d{4}-\d{2}-\d{2})/)?.[1];
    if (!vid || !title) return [];
    const text = unescape(title.trim());
    return [{ id: vid, title: { hi: text, en: text }, date }];
  });
}

let feed: Promise<Video[]> | undefined;

/** Hand-picked videos first, then the latest uploads read from YouTube while the site is built. */
export function allVideos(): Promise<Video[]> {
  feed ??= (async () => {
    if (!id) return [];
    try {
      const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`, { signal: AbortSignal.timeout(10000) });
      return r.ok ? parseFeed(await r.text()) : [];
    } catch {
      return []; // the playlist player on the page still shows every video
    }
  })();
  return feed.then((list) => [...VIDEOS, ...list.filter((v) => !VIDEOS.some((x) => x.id === v.id))]);
}
