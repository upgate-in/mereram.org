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
    document.fonts.load('700 48px "Kalam"', 'राम'),
  ]).catch(() => {});
  if (!figure) figure = await loadImage(withBase('/images/ravi-ji-cutout.webp')).catch(() => null);

  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d')!;

  // background
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#fffaf1');
  g.addColorStop(0.55, '#f8e8cf');
  g.addColorStop(1, '#efd2a8');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // mandala rings
  ctx.save();
  ctx.strokeStyle = 'rgba(138,90,50,0.10)';
  for (let r = 120; r < 760; r += 46) {
    ctx.lineWidth = r % 92 === 0 ? 2 : 1;
    ctx.beginPath();
    ctx.arc(W / 2, 560, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  // border
  ctx.strokeStyle = '#b07d52';
  ctx.lineWidth = 4;
  ctx.strokeRect(34, 34, W - 68, H - 68);
  ctx.strokeStyle = 'rgba(176,125,82,.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(48, 48, W - 96, H - 96);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  // heading
  ctx.fillStyle = '#c2571f';
  ctx.font = '700 58px "Kalam", cursive';
  ctx.fillText(c.heading, W / 2, 150);
  ctx.fillStyle = '#8a5a32';
  ctx.font = '600 28px "Mukta", sans-serif';
  ctx.fillText(c.dateLabel, W / 2, 196);
  // ornament
  ctx.fillStyle = '#b07d52';
  ctx.fillRect(W / 2 - 90, 222, 180, 3);
  ctx.beginPath();
  ctx.arc(W / 2, 223.5, 8, 0, Math.PI * 2);
  ctx.fill();

  // verse
  let y = 300;
  ctx.fillStyle = '#3b2412';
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
  ctx.fillStyle = '#b07d52';
  ctx.fillRect(W / 2 - 40, y - 18, 80, 2);
  y += 34;

  // meaning
  ctx.fillStyle = '#4b3e33';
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
  ctx.fillStyle = '#8a5a32';
  ctx.font = '600 28px "Mukta", sans-serif';
  ctx.fillText(c.source, W / 2, 1060);

  // branding band
  const by = 1110;
  const bg = ctx.createLinearGradient(0, by, W, H);
  bg.addColorStop(0, '#8a5a32');
  bg.addColorStop(1, '#c2571f');
  ctx.fillStyle = bg;
  ctx.fillRect(50, by, W - 100, H - by - 50);
  // avatar
  const cx = 160;
  const cy = by + 95;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, 78, 0, Math.PI * 2);
  ctx.fillStyle = '#f6d9a8';
  ctx.fill();
  ctx.clip();
  if (figure) {
    const s = 210 / figure.width;
    ctx.drawImage(figure, cx - 105, cy - 70, 210, figure.height * s);
  }
  ctx.restore();
  ctx.strokeStyle = '#fff3dc';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 78, 0, Math.PI * 2);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#fff';
  ctx.font = '700 44px "Kalam", cursive';
  ctx.fillText(c.person, 270, by + 78);
  ctx.font = '600 27px "Mukta", sans-serif';
  ctx.fillStyle = '#ffe9cc';
  ctx.fillText(c.org, 270, by + 120);
  ctx.font = '400 25px "Mukta", sans-serif';
  ctx.fillText(`☎ ${c.phone}   •   ${c.site}`, 270, by + 160);
  return cv;
}

export function canvasToFile(cv: HTMLCanvasElement, name: string): Promise<File> {
  return new Promise((res) => cv.toBlob((b) => res(new File([b!], name, { type: 'image/png' })), 'image/png'));
}
