/**
 * Builds every raster image the site uses from assets/source/banner-original.webp
 * and the SVG scenes in scripts/art.mjs. Text images (logo, favicons, social cards)
 * are rendered in headless Chromium so Devanagari is shaped correctly.
 *
 *   npm run images
 */
import sharp from 'sharp';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { scenes } from './art.mjs';

// Playwright is used only here (it is preinstalled in many CI images; otherwise `npm i -D playwright`).
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (...p) => path.join(root, 'public', 'images', ...p);
const tmp = path.join(root, 'assets', 'build');
await fs.mkdir(tmp, { recursive: true });
for (const d of ['', 'art', 'hero', 'og']) await fs.mkdir(pub(d), { recursive: true });

// 1. figures cut out of the banner
execFileSync('python3', ['-I', path.join(root, 'scripts/cutout.py'), path.join(root, 'assets/source/banner-original.webp'), tmp], { stdio: 'inherit' });
await sharp(path.join(tmp, 'ravi-ji-cutout.png')).webp({ quality: 86, alphaQuality: 90 }).toFile(pub('ravi-ji-cutout.webp'));
await sharp(path.join(tmp, 'ravi-ji-cutout.png')).png({ compressionLevel: 9, palette: false }).toFile(pub('ravi-ji-cutout.png'));
await sharp(path.join(tmp, 'shri-ram-cutout.png')).webp({ quality: 86, alphaQuality: 90 }).toFile(pub('shri-ram-cutout.webp'));
await sharp(path.join(tmp, 'ravi-ji-crop.png')).sharpen({ sigma: 0.6 }).jpeg({ quality: 86, mozjpeg: true }).toFile(pub('ravi-ji-samdarshi.jpg'));
await sharp(path.join(tmp, 'shri-ram-crop.png')).sharpen({ sigma: 0.6 }).jpeg({ quality: 86, mozjpeg: true }).toFile(pub('shri-ram.jpg'));
await sharp(path.join(root, 'assets/source/banner-original.webp')).jpeg({ quality: 86, mozjpeg: true }).toFile(pub('banner-mere-ram-seva-sansthan.jpg'));
await sharp(path.join(root, 'assets/source/banner-original.webp')).webp({ quality: 84 }).toFile(pub('banner-mere-ram-seva-sansthan.webp'));

// 2. scenes
for (const [name, fn] of Object.entries(scenes)) {
  const src = Buffer.from(fn());
  if (name === 'texture') {
    await sharp(src).resize(1600, 900).webp({ quality: 70 }).toFile(pub('hero', 'texture-sepia.webp'));
    continue;
  }
  await sharp(src).resize(1600, 900).webp({ quality: 76 }).toFile(pub('art', `${name}.webp`));
  await sharp(src).resize(800, 450).webp({ quality: 74 }).toFile(pub('art', `${name}-sm.webp`));
  await sharp(src).resize(1200, 675).png().toFile(path.join(tmp, `${name}.png`));
}

// 3. text images in Chromium
const fontDir = path.join(root, 'node_modules/@fontsource');
const ff = (fam, pkg, file) => `@font-face{font-family:'${fam}';src:url('${pathToFileURL(path.join(fontDir, pkg, 'files', file))}') format('woff2');}`;
const fonts = [
  ff('Kalam', 'kalam', 'kalam-devanagari-700-normal.woff2'),
  ff('Kalam', 'kalam', 'kalam-latin-700-normal.woff2'),
  ff('Tiro', 'tiro-devanagari-hindi', 'tiro-devanagari-hindi-devanagari-400-normal.woff2'),
  ff('Tiro', 'tiro-devanagari-hindi', 'tiro-devanagari-hindi-latin-400-normal.woff2'),
  ff('Mukta', 'mukta', 'mukta-devanagari-600-normal.woff2'),
  ff('Mukta', 'mukta', 'mukta-latin-600-normal.woff2'),
  ff('Baskerville', 'libre-baskerville', 'libre-baskerville-latin-400-normal.woff2'),
].join('\n');
const base = `<style>${fonts}
*{margin:0;padding:0;box-sizing:border-box}
body{width:var(--w);height:var(--h);overflow:hidden;font-family:Mukta,sans-serif}
</style>`;

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
async function shot(html, w, h, file, type = 'png') {
  const f = path.join(tmp, 'page.html');
  await fs.writeFile(f, `<!doctype html><html><head><meta charset="utf-8">${base}<style>:root{--w:${w}px;--h:${h}px}</style></head><body>${html}</body></html>`);
  await page.setViewportSize({ width: w, height: h });
  await page.goto(pathToFileURL(f).href);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(120);
  const buf = await page.screenshot({ type: 'png', omitBackground: type === 'png-alpha' });
  return buf;
}

// logo + icons: "राम" on a bronze-saffron medallion
const logoHtml = (size, round = true) => `<div style="width:${size}px;height:${size}px;display:grid;place-items:center;background:${round ? 'transparent' : '#8a5a32'}">
  <div style="width:${size}px;height:${size}px;border-radius:${round ? '50%' : '0'};background:radial-gradient(circle at 35% 30%,#d9783a,#a4532a 55%,#6d3519);display:grid;place-items:center;position:relative">
    <div style="position:absolute;inset:${size * 0.045}px;border-radius:50%;border:${Math.max(1, size * 0.012)}px solid rgba(255,230,180,.55)"></div>
    <span style="font-family:Kalam;font-weight:700;color:#fff8ea;font-size:${size * 0.44}px;line-height:1;transform:translateY(${size * 0.04}px) rotate(-4deg);text-shadow:0 ${size * 0.01}px ${size * 0.03}px rgba(0,0,0,.25)">राम</span>
  </div></div>`;
await sharp(await shot(logoHtml(512), 512, 512, '', 'png-alpha')).png().toFile(pub('logo-512.png'));
await sharp(await shot(logoHtml(192), 192, 192, '', 'png-alpha')).png().toFile(path.join(root, 'public', 'icon-192.png'));
await sharp(await shot(logoHtml(512), 512, 512, '', 'png-alpha')).png().toFile(path.join(root, 'public', 'icon-512.png'));
await sharp(await shot(logoHtml(180, false), 180, 180, '')).png().toFile(path.join(root, 'public', 'apple-touch-icon.png'));
const fav = await sharp(await shot(logoHtml(64), 64, 64, '', 'png-alpha')).resize(32, 32).png().toBuffer();
await fs.writeFile(path.join(root, 'public', 'favicon-32.png'), fav);
{
  // favicon.ico holding one PNG image
  const head = Buffer.alloc(22);
  head.writeUInt16LE(0, 0);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(1, 4);
  head.writeUInt8(32, 6);
  head.writeUInt8(32, 7);
  head.writeUInt8(0, 8);
  head.writeUInt8(0, 9);
  head.writeUInt16LE(1, 10);
  head.writeUInt16LE(32, 12);
  head.writeUInt32LE(fav.length, 14);
  head.writeUInt32LE(22, 18);
  await fs.writeFile(path.join(root, 'public', 'favicon.ico'), Buffer.concat([head, fav]));
}

// social cards 1200×630
const figure = pathToFileURL(pub('ravi-ji-cutout.png')).href;
function card({ title, sub, art, lang, fig = false }) {
  const artUrl = pathToFileURL(path.join(tmp, `${art}.png`)).href;
  const hi = lang === 'hi';
  return `<div style="position:relative;width:1200px;height:630px;overflow:hidden;background:#3b1a0c">
    <img src="${artUrl}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">
    <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(40,16,6,.92) 0%,rgba(60,24,8,.82) 46%,rgba(60,24,8,.15) 78%,rgba(0,0,0,0) 100%)"></div>
    ${fig ? `<img src="${figure}" style="position:absolute;right:30px;bottom:0;height:560px;filter:drop-shadow(0 20px 30px rgba(0,0,0,.35))">` : ''}
    <div style="position:absolute;left:70px;top:58px;width:${fig ? 660 : 760}px;color:#fff">
      <div style="font-family:Kalam;font-weight:700;font-size:44px;color:#ffd9a0;transform:rotate(-3deg);transform-origin:left">॥ मेरे राम ॥</div>
      <div style="margin-top:26px;font-family:${hi ? 'Tiro' : 'Baskerville'},serif;font-size:${title.length > 34 ? 52 : 64}px;line-height:1.18">${title}</div>
      <div style="margin-top:20px;font-size:28px;line-height:1.35;color:#f6e3c8">${sub}</div>
    </div>
    <div style="position:absolute;left:70px;bottom:44px;display:flex;gap:18px;align-items:center;color:#fff;font-size:24px">
      <span style="background:#c2571f;padding:8px 18px;border-radius:30px;font-weight:600">${hi ? "रवि जी 'समदर्शी'" : "Ravi Ji 'Samdarshi'"}</span>
      <span style="opacity:.9">${hi ? 'कथा बुकिंग' : 'Katha booking'}: +91 94110 48839</span>
    </div>
  </div>`;
}
const cards = {
  default: {
    art: 'ayodhya',
    fig: true,
    hi: ["रवि जी 'समदर्शी'", 'श्रीराम कथा वाचक • संस्थापक, मेरे राम सेवा संस्थान, उझानी (बदायूँ)'],
    en: ["Ravi Ji 'Samdarshi'", 'Shri Ram Katha Vachak • Founder, Mere Ram Seva Sansthan, Ujhani (Budaun)'],
  },
  booking: {
    art: 'diyas',
    fig: true,
    hi: ['अपने नगर में श्रीराम कथा कराएँ', 'कथा, सुन्दरकाण्ड व प्रवचन की बुकिंग — फ़ॉर्म, कॉल या व्हाट्सऐप से'],
    en: ['Host a Shri Ram Katha', 'Book a katha, Sundar Kand or pravachan — by form, call or WhatsApp'],
  },
  manas: {
    art: 'pothi',
    hi: ['श्रीरामचरितमानस', 'सातों काण्ड — दोहा-दर-दोहा मूल पाठ, अंग्रेज़ी अनुवाद व व्याख्या'],
    en: ['Shri Ramcharitmanas', 'All seven Kands — doha by doha, with English translation and notes'],
  },
  valmiki: {
    art: 'dhanush',
    hi: ['वाल्मीकि रामायण', 'सात काण्ड, 23,000+ श्लोक — संस्कृत मूल, लिप्यंतरण व अंग्रेज़ी अर्थ'],
    en: ['Valmiki Ramayan', '7 Kandas, 23,000+ shlokas — Sanskrit, transliteration and English meaning'],
  },
  chaupai: {
    art: 'lotusPond',
    hi: ['आज की चौपाई', 'प्रतिदिन श्रीरामचरितमानस की एक चौपाई — अर्थ सहित, चित्र रूप में साझा करें'],
    en: ["Today's Chaupai", 'A chaupai from the Ramcharitmanas every day — with meaning, shareable as an image'],
  },
  hanuman: {
    art: 'gada',
    hi: ['श्री हनुमान चालीसा', 'पूर्ण पाठ, सरल हिन्दी अर्थ व अंग्रेज़ी भावार्थ'],
    en: ['Shri Hanuman Chalisa', 'Full text with simple Hindi and English meaning'],
  },
  'blog-ram-katha': { art: 'ayodhya', hi: ['राम कथा', 'कथा सागर — श्रीराम कथा के प्रसंग'], en: ['Ram Katha', 'Katha Sagar — episodes of the Ram Katha'] },
  'blog-characters': { art: 'dhanush', hi: ['मानस के पात्र', 'कथा सागर — रामायण के पात्र और उनके संदेश'], en: ['Characters of the Ramayan', 'Katha Sagar — the people of the Ramayan and what they teach'] },
  'blog-manas': { art: 'pothi', hi: ['मानस चिंतन', 'कथा सागर — चौपाइयों का भाव और अर्थ'], en: ['Manas Reflections', 'Katha Sagar — the meaning behind the chaupais'] },
  'blog-hanuman': { art: 'gada', hi: ['हनुमत कथा', 'कथा सागर — श्री हनुमान जी के प्रसंग'], en: ['Hanuman Katha', 'Katha Sagar — stories of Shri Hanuman'] },
  'blog-festivals': { art: 'diyas', hi: ['पर्व और उत्सव', 'कथा सागर — राम नवमी, दीपावली, विवाह पंचमी'], en: ['Festivals', 'Katha Sagar — Ram Navami, Diwali, Vivah Panchami'] },
  'blog-teachings': { art: 'vat', hi: ['जीवन संदेश', 'कथा सागर — राम कथा से जीवन की सीख'], en: ['Life Lessons', 'Katha Sagar — lessons for life from the Ram Katha'] },
  'blog-places': { art: 'chitrakoot', hi: ['राम तीर्थ', 'कथा सागर — अयोध्या से रामेश्वरम् तक'], en: ['Sacred Places', 'Katha Sagar — from Ayodhya to Rameshwaram'] },
  'blog-sadhana': { art: 'lotusPond', hi: ['साधना और भक्ति', 'कथा सागर — नाम जप, पाठ और भक्ति के नियम'], en: ['Sadhana & Bhakti', 'Katha Sagar — naam jap, path and devotion'] },
};
for (const [key, c] of Object.entries(cards)) {
  for (const lang of ['hi', 'en']) {
    const [title, sub] = c[lang];
    const buf = await shot(card({ title, sub, art: c.art, lang, fig: c.fig }), 1200, 630, '');
    const name = key === 'default' ? (lang === 'hi' ? 'og-default.jpg' : 'og-default-en.jpg') : path.join('og', `${key}-${lang}.jpg`);
    await sharp(buf).jpeg({ quality: 82, mozjpeg: true }).toFile(pub(name));
  }
}
await browser.close();
console.log('images done');
