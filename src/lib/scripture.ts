/**
 * Build-time loaders for the scripture data. The kand files are large (≈50 MB in all),
 * so they are read with fs instead of being imported through the bundler.
 */
import fs from 'node:fs';
import path from 'node:path';

const DATA = path.join(process.cwd(), 'src', 'data');
const cache = new Map<string, unknown>();
function load<T>(rel: string): T {
  if (!cache.has(rel)) cache.set(rel, JSON.parse(fs.readFileSync(path.join(DATA, rel), 'utf8')));
  return cache.get(rel) as T;
}

/* ---------- Shri Ramcharitmanas ---------- */
export interface ManasTr {
  iast?: string;
  en?: string;
  sp?: string;
  cm?: [string, string][];
  w?: [string, string][];
  who?: string;
}
export interface ManasUnit {
  t: 'c' | 'd' | 's' | 'ch' | 'sh';
  x: string;
  no?: string;
  ch?: string;
  tr?: ManasTr[];
}
export interface ManasGroup {
  id: string;
  units: ManasUnit[];
}
export interface ManasSection {
  g: number | string;
  title: string;
  summary: string;
}
export interface ManasKand {
  slug: string;
  hi: string;
  en: string;
  summary: string;
  sections: ManasSection[];
  groups: ManasGroup[];
}
export interface ManasIndexKand {
  slug: string;
  hi: string;
  en: string;
  summary: string;
  groups: { id: string; first: string }[];
  sections: ManasSection[];
}
export const MANAS_ORDER = ['bal-kand', 'ayodhya-kand', 'aranya-kand', 'kishkindha-kand', 'sundar-kand', 'lanka-kand', 'uttar-kand'];
export const manasIndex = () => load<ManasIndexKand[]>('manas/index.json');
export const manasKand = (slug: string) => load<ManasKand>(`manas/${slug}.json`);

export function manasGroupSlug(id: string) {
  return id === 'mangalacharan' || id === 'samapan' ? id : `doha-${id}`;
}
export function manasGroupLabel(id: string, lang: 'hi' | 'en') {
  if (id === 'mangalacharan') return lang === 'hi' ? 'मंगलाचरण' : 'Mangalacharan';
  if (id === 'samapan') return lang === 'hi' ? 'समापन' : 'Conclusion';
  return lang === 'hi' ? `दोहा ${id}` : `Doha ${id}`;
}
export const UNIT_LABEL: Record<ManasUnit['t'], { hi: string; en: string }> = {
  c: { hi: 'चौपाई', en: 'Chaupai' },
  d: { hi: 'दोहा', en: 'Doha' },
  s: { hi: 'सोरठा', en: 'Sortha' },
  ch: { hi: 'छंद', en: 'Chhand' },
  sh: { hi: 'श्लोक', en: 'Shlok' },
};

/* ---------- Valmiki Ramayan ---------- */
export interface ValmikiVerse {
  n: number;
  x: string;
  iast?: string;
  en?: string;
  sp?: string;
  cm?: [string, string][];
}
export interface ValmikiSarga {
  n: number;
  title: string;
  summary?: string;
  verses: ValmikiVerse[];
}
export interface ValmikiKand {
  slug: string;
  hi: string;
  en: string;
  summary: string;
  sargas: ValmikiSarga[];
}
export interface ValmikiIndexKand {
  slug: string;
  hi: string;
  en: string;
  summary: string;
  sargas: { n: number; title: string; count: number }[];
}
export const VALMIKI_ORDER = ['bala-kanda', 'ayodhya-kanda', 'aranya-kanda', 'kishkindha-kanda', 'sundara-kanda', 'yuddha-kanda', 'uttara-kanda'];
export const valmikiIndex = () => load<ValmikiIndexKand[]>('valmiki/index.json');
export const valmikiKand = (slug: string) => load<ValmikiKand>(`valmiki/${slug}.json`);

/** Strip IAST diacritics for plain-ASCII titles/descriptions. */
export function plain(s: string) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ṃ/g, 'm');
}

/** IAST in the data uses "." for । and ".." for ॥ — restore the dandas for display. */
export function iastFmt(s: string) {
  return s
    .replace(/\.\.(\d+)\.\./g, ' ॥$1॥')
    .replace(/\.\./g, ' ॥')
    .replace(/\.(?=\s|$)/g, ' ।');
}
