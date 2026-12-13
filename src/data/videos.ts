import type { L10n } from '@/i18n';

/**
 * YouTube videos. Add a video by pasting its 11-character id
 * (the part after watch?v= in the link) at the top of this list.
 * Example: { id: 'dQw4w9WgXcQ', title: { hi: '…', en: '…' }, date: '2026-04-10' }
 */
export interface Video {
  id: string;
  title: L10n;
  date?: string;
  kind?: 'katha' | 'sundarkand' | 'pravachan' | 'bhajan';
}

export const VIDEOS: Video[] = [];
