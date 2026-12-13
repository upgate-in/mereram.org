import data from '@/data/chaupais.json';
import { istDayNumber } from './panchang';

export interface Chaupai {
  n: number;
  k: string;
  kh: string;
  ke: string;
  g: string;
  t: string;
  l: string[];
  hi: string;
  en: string;
}
export const CHAUPAIS = data as Chaupai[];

export function chaupaiForDay(day = istDayNumber()): Chaupai {
  return CHAUPAIS[((day % CHAUPAIS.length) + CHAUPAIS.length) % CHAUPAIS.length];
}

export function groupLabel(g: string, lang: 'hi' | 'en') {
  if (g === 'mangalacharan') return lang === 'hi' ? 'मंगलाचरण' : 'Mangalacharan';
  if (g === 'samapan') return lang === 'hi' ? 'समापन' : 'Conclusion';
  return lang === 'hi' ? `दोहा ${g}` : `Doha ${g}`;
}
export function groupSlug(g: string) {
  return g === 'mangalacharan' || g === 'samapan' ? g : `doha-${g}`;
}
export function readerHref(c: Pick<Chaupai, 'k' | 'g'>) {
  return `/ramcharitmanas/${c.k}/${groupSlug(c.g)}/`;
}
