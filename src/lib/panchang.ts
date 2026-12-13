/**
 * Small calendar helpers that work both at build time and in the browser.
 * Full-moon (Purnima) dates use Jean Meeus' "Astronomical Algorithms" (ch. 49),
 * accurate to a few minutes — the Hindu Purnima tithi observed for a vrat can
 * fall a day earlier/later, so the site labels these dates as approximate.
 */
const RAD = Math.PI / 180;

function fullMoonJDE(k: number): number {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const T4 = T3 * T;
  let jde = 2451550.09766 + 29.530588861 * k + 0.00015437 * T2 - 0.00000015 * T3 + 0.00000000073 * T4;
  const E = 1 - 0.002516 * T - 0.0000074 * T2;
  const M = (2.5534 + 29.1053567 * k - 0.0000014 * T2 - 0.00000011 * T3) * RAD;
  const Mp = (201.5643 + 385.81693528 * k + 0.0107582 * T2 + 0.00001238 * T3 - 0.000000058 * T4) * RAD;
  const F = (160.7108 + 390.67050284 * k - 0.0016118 * T2 - 0.00000227 * T3 + 0.000000011 * T4) * RAD;
  const Om = (124.7746 - 1.56375588 * k + 0.0020672 * T2 + 0.00000215 * T3) * RAD;
  jde +=
    -0.40614 * Math.sin(Mp) +
    0.17302 * E * Math.sin(M) +
    0.01614 * Math.sin(2 * Mp) +
    0.01043 * Math.sin(2 * F) +
    0.00734 * E * Math.sin(Mp - M) -
    0.00515 * E * Math.sin(Mp + M) +
    0.00209 * E * E * Math.sin(2 * M) -
    0.00111 * Math.sin(Mp - 2 * F) -
    0.00057 * Math.sin(Mp + 2 * F) +
    0.00056 * E * Math.sin(2 * Mp + M) -
    0.00042 * Math.sin(3 * Mp) +
    0.00042 * E * Math.sin(M + 2 * F) +
    0.00038 * E * Math.sin(M - 2 * F) -
    0.00024 * E * Math.sin(2 * Mp - M) -
    0.00017 * Math.sin(Om);
  return jde;
}

/** ISO date (YYYY-MM-DD, Indian Standard Time) of a Date. */
export function istISO(d: Date): string {
  return new Date(d.getTime() + 5.5 * 3600000).toISOString().slice(0, 10);
}

/** Full-moon dates (IST, YYYY-MM-DD) between two dates. */
export function purnimas(from: Date, to: Date): string[] {
  const out: string[] = [];
  const yFrom = from.getUTCFullYear() + from.getUTCMonth() / 12;
  let k = Math.floor((yFrom - 2000) * 12.3685) - 1;
  for (let i = 0; i < 400; i++, k++) {
    const jde = fullMoonJDE(k + 0.5);
    const ms = (jde - 2440587.5) * 86400000 - 69000; // TT → UT (≈69 s)
    if (ms > to.getTime()) break;
    if (ms >= from.getTime() - 86400000) out.push(istISO(new Date(ms)));
  }
  return out;
}

/** Tuesdays (IST) between two dates — weekly Sundar Kand path. */
export function tuesdays(from: Date, to: Date): string[] {
  const out: string[] = [];
  const d = new Date(istISO(from) + 'T00:00:00Z');
  while (d.getUTCDay() !== 2) d.setUTCDate(d.getUTCDate() + 1);
  while (d.getTime() <= to.getTime()) {
    out.push(d.toISOString().slice(0, 10));
    d.setUTCDate(d.getUTCDate() + 7);
  }
  return out;
}

/** Day number in IST since 2020-01-01 — used to rotate the daily chaupai. */
export function istDayNumber(d = new Date()): number {
  const iso = istISO(d);
  return Math.floor((Date.parse(iso + 'T00:00:00Z') - Date.parse('2020-01-01T00:00:00Z')) / 86400000);
}
