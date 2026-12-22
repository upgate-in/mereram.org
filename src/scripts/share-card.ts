import { withBase } from '@/lib/base';

/**
 * Draws a branded 1080×1350 image of a chaupai in the browser (canvas) so it can be
 * shared on WhatsApp / Instagram / Facebook or downloaded.
 */
export interface CardInput {
  lines: string[];
  meaning: string;
  meaningEn?: string;
  source: string;
  dateLabel: string;
  heading: string;
  person: string;
  org: string;
  phone: string;
  site: string;
}

const W = 1080;
const H = 1350;
let figure: HTMLImageElement | null = null;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = src;
  });
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const words = text.split(/\s+/);
  const out: string[] = [];
  let cur = '';
  for (const w of words) {
    const t = cur ? cur + ' ' + w : w;
    if (ctx.measureText(t).width > maxW && cur) {
      out.push(cur);
      cur = w;
    } else cur = t;
  }
  if (cur) out.push(cur);
  return out;
}

function fitLines(ctx: CanvasRenderingContext2D, text: string, family: string, start: number, min: number, maxW: number, maxLines: number) {
  let size = start;
  let lines: string[] = [];
  for (; size >= min; size -= 2) {
    ctx.font = `${size}px ${family}`;
    lines = wrap(ctx, text, maxW);
    if (lines.length <= maxLines) break;
  }
  return { size, lines };
}

export async function drawCard(c: CardInput): Promise<HTMLCanvasElement> {
  await Promise.all([
    document.fonts.load('48px "Tiro Devanagari Hindi"', 'राम'),
    document.fonts.load('600 32px "Mukta"', 'राम'),
    document.fonts.load('400 32px "Mukta"', 'राम'),
    document.fonts.load('400 48px "Rozha One"', 'राम'),
  ]).catch(() => {});
  if (!figure) figure = await loadImage(withBase('/images/ravi-ji-cutout.webp')).catch(() => null);

  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d')!;

  // white page inside the vermilion border of the old folios
  ctx.fillStyle = '#b5291f';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#231b26';
  ctx.fillRect(40, 40, W - 80, H - 80);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(44, 44, W - 88, H - 88);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  // heading
  ctx.fillStyle = '#b5291f';
  ctx.font = '400 58px "Rozha One", serif';
  ctx.fillText(c.heading, W / 2, 150);
  ctx.fillStyle = '#8c1b14';
  ctx.font = '600 28px "Mukta", sans-serif';
  ctx.fillText(c.dateLabel, W / 2, 196);
  // verse
  let y = 300;
  ctx.fillStyle = '#231b26';
  const verseText = c.lines.flatMap((l) => l.split(/(?<=।)\s*/)).filter(Boolean);
  const vsize = verseText.length > 6 ? 40 : verseText.length > 4 ? 44 : 50;
  ctx.font = `${vsize}px "Tiro Devanagari Hindi", serif`;
  for (const half of verseText) {
    for (const ln of wrap(ctx, half.trim(), W - 200)) {
      ctx.fillText(ln, W / 2, y);
      y += vsize * 1.55;
    }
  }
  y += 12;
  y += 34;

  // meaning
  ctx.fillStyle = '#4d4552';
  const room = 1010 - y;
  const m = fitLines(ctx, c.meaning, '"Mukta", sans-serif', 34, 24, W - 190, Math.max(3, Math.floor(room / 44)));
  ctx.font = `${m.size}px "Mukta", sans-serif`;
  for (const ln of m.lines) {
    ctx.fillText(ln, W / 2, y);
    y += m.size * 1.45;
  }
  if (c.meaningEn && y < 960) {
    y += 8;
    ctx.fillStyle = '#6a5c50';
    const e = fitLines(ctx, c.meaningEn, 'italic "Mukta", sans-serif', 26, 20, W - 210, Math.floor((1010 - y) / 34));
    ctx.font = `italic ${e.size}px "Mukta", sans-serif`;
    for (const ln of e.lines) {
      if (y > 1010) break;
      ctx.fillText(ln, W / 2, y);
      y += e.size * 1.4;
    }
  }
  // source
  ctx.fillStyle = '#8c1b14';
  ctx.font = '600 28px "Mukta", sans-serif';
  ctx.fillText(c.source, W / 2, 1060);

  // branding band
  const by = 1110;
  ctx.fillStyle = '#e6a522';
  ctx.fillRect(44, by, W - 88, H - by - 44);
  // avatar
  const cx = 160;
  const cy = by + 95;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 78, 0, Math.PI * 2);
  ctx.fillStyle = '#fbeabd';
  ctx.fill();
  ctx.clip();
  if (figure) {
    const s = 210 / figure.width;
    ctx.drawImage(figure, cx - 105, cy - 70, 210, figure.height * s);
  }
  ctx.restore();
  ctx.strokeStyle = '#b5291f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 78, 0, Math.PI * 2);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#231b26';
  ctx.font = '400 44px "Rozha One", serif';
  ctx.fillText(c.person, 270, by + 78);
  ctx.font = '600 27px "Mukta", sans-serif';
  ctx.fillStyle = '#231b26';
  ctx.fillText(c.org, 270, by + 120);
  ctx.font = '400 25px "Mukta", sans-serif';
  ctx.fillText(`${c.phone}    ${c.site}`, 270, by + 160);
  return cv;
}

export function canvasToFile(cv: HTMLCanvasElement, name: string): Promise<File> {
  return new Promise((res) => cv.toBlob((b) => res(new File([b!], name, { type: 'image/png' })), 'image/png'));
}
