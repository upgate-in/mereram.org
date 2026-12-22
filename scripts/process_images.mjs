/**
 * Builds the logo, favicons and social cards (rendered in headless Chromium so
 * Devanagari is shaped correctly) and the figures cut out of the banner.
 * The paintings themselves are made by scripts/paintings.py and scripts/hero_layers.py.
 *
 *   npm run images            everything
 *   npm run images -- cards   only the social cards (after adding a blog post)
 */
import sharp from 'sharp';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Playwright is used only here (it is preinstalled in many CI images; otherwise `npm i -D playwright`).
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (...p) => path.join(root, 'public', 'images', ...p);
const tmp = path.join(root, 'assets', 'build');
const cardsOnly = process.argv.includes('cards');
await fs.mkdir(tmp, { recursive: true });
await fs.mkdir(pub('og'), { recursive: true });

if (!cardsOnly) {
  // figures cut out of the banner
  execFileSync('python3', ['-I', path.join(root, 'scripts/cutout.py'), path.join(root, 'assets/source/banner-original.webp'), tmp], { stdio: 'inherit' });
  await sharp(path.join(tmp, 'ravi-ji-cutout.png')).webp({ quality: 86, alphaQuality: 90 }).toFile(pub('ravi-ji-cutout.webp'));
  await sharp(path.join(tmp, 'ravi-ji-cutout.png')).png({ compressionLevel: 9, palette: false }).toFile(pub('ravi-ji-cutout.png'));
  await sharp(path.join(tmp, 'shri-ram-cutout.png')).webp({ quality: 86, alphaQuality: 90 }).toFile(pub('shri-ram-cutout.webp'));
  await sharp(path.join(tmp, 'ravi-ji-crop.png')).sharpen({ sigma: 0.6 }).jpeg({ quality: 86, mozjpeg: true }).toFile(pub('ravi-ji-samdarshi.jpg'));
  await sharp(path.join(tmp, 'shri-ram-crop.png')).sharpen({ sigma: 0.6 }).jpeg({ quality: 86, mozjpeg: true }).toFile(pub('shri-ram.jpg'));
  await sharp(path.join(root, 'assets/source/banner-original.webp')).jpeg({ quality: 86, mozjpeg: true }).toFile(pub('banner-mere-ram-seva-sansthan.jpg'));
  await sharp(path.join(root, 'assets/source/banner-original.webp')).webp({ quality: 84 }).toFile(pub('banner-mere-ram-seva-sansthan.webp'));
}

const fontDir = path.join(root, 'node_modules/@fontsource');
const ff = (fam, pkg, file) => `@font-face{font-family:'${fam}';src:url('${pathToFileURL(path.join(fontDir, pkg, 'files', file))}') format('woff2');}`;
const fonts = [
  ff('Rozha', 'rozha-one', 'rozha-one-latin-400-normal.woff2'),
  ff('RozhaD', 'rozha-one', 'rozha-one-devanagari-400-normal.woff2'),
  ff('Mukta', 'mukta', 'mukta-latin-600-normal.woff2'),
  ff('Noto', 'noto-sans-devanagari', 'noto-sans-devanagari-devanagari-700-normal.woff2'),
].join('\n');
const LOGO = 'Rozha,RozhaD,serif';
const HEAD = 'Rozha,Noto,serif';
const base = `<style>${fonts}
*{margin:0;padding:0;box-sizing:border-box}
body{width:var(--w);height:var(--h);overflow:hidden;font-family:Mukta,Noto,sans-serif}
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

// logo + icons: the Name in turmeric on a vermilion seal
const logoHtml = (size, round = true) => `<div style="width:${size}px;height:${size}px;border-radius:${round ? '50%' : '0'};background:#b5291f;display:grid;place-items:center;position:relative">
  ${size > 100 ? `<div style="position:absolute;inset:${size * 0.05}px;border-radius:50%;border:${size * 0.014}px solid #e6a522"></div>` : ''}
  <span style="font-family:${LOGO};color:#e6a522;font-size:${size * (size > 100 ? 0.46 : 0.6)}px;line-height:1;transform:translateY(${size * 0.05}px)">राम</span>
</div>`;
if (!cardsOnly) {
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
}

// social cards 1200×630: the title on the painted field, the painting beside it
const img = (p) => pathToFileURL(pub(p)).href;
function card({ title, sub, art, pos = '50% 30%', lang }) {
  const hi = lang === 'hi';
  const size = (title.length > 46 ? 50 : title.length > 26 ? 60 : 78) * (hi ? 0.86 : 1);
  return `<div style="position:relative;width:1200px;height:630px;overflow:hidden;background:#e6a522 url('${img('hero/haldi.webp')}');color:#231b26;border-bottom:16px solid #b5291f">
    <img src="${img(art)}" style="position:absolute;right:0;top:0;width:500px;height:614px;object-fit:cover;object-position:${pos};border-left:16px solid #b5291f">
    <div style="position:absolute;left:64px;top:52px;width:590px">
      <div style="font-family:${LOGO};font-size:38px;color:#8c1b14">॥ मेरे राम ॥</div>
      <div style="margin-top:34px;font-family:${HEAD};font-size:${size}px;line-height:${hi ? 1.3 : 1.14}">${title}</div>
      <div style="margin-top:20px;font-size:28px;line-height:1.4">${sub}</div>
    </div>
    <div style="position:absolute;left:64px;bottom:40px;font-size:25px">mereram.org</div>
  </div>`;
}
const P = (n) => `paintings/${n}.webp`;
const RAVI = 'ravi-ji-vyaspeeth.webp';
const cards = {
  default: { art: RAVI, hi: ["रवि जी 'समदर्शी'", 'श्रीराम कथा वाचक, उझानी (बदायूँ)'], en: ["Ravi Ji 'Samdarshi'", 'Shri Ram Katha vachak, Ujhani (Budaun)'] },
  booking: { art: RAVI, hi: ['अपने गाँव में रामकथा कराइए', 'फ़ोन और व्हाट्सऐप +91 94110 48839'], en: ['Host a Ram Katha in your town', 'Phone and WhatsApp +91 94110 48839'] },
  manas: { art: P('chitrakoot'), hi: ['श्रीरामचरितमानस', 'सातों काण्ड, हर दोहा अर्थ के साथ'], en: ['Shri Ramcharitmanas', 'All seven kands, every doha with its meaning'] },
  valmiki: { art: P('valmiki-krauncha'), hi: ['वाल्मीकि रामायण', 'संस्कृत श्लोक, अंग्रेज़ी अर्थ के साथ'], en: ['Valmiki Ramayan', 'The Sanskrit shlokas with English meaning'] },
  chaupai: { art: P('ram-darbar-ravi-varma'), hi: ['आज की चौपाई', 'रोज़ मानस की एक चौपाई, अर्थ के साथ'], en: ["Today's Chaupai", 'One verse of the Manas every day'] },
  hanuman: { art: P('hanuman-parvat'), pos: '50% 40%', hi: ['श्री हनुमान चालीसा', 'पूरा पाठ, हर चौपाई का अर्थ'], en: ['Shri Hanuman Chalisa', 'The full text with its meaning'] },
  'blog-ram-katha': { art: P('rajyabhishek'), hi: ['राम कथा', 'श्रीराम के जन्म से राज्याभिषेक तक'], en: ['Ram Katha', 'From the birth of Ram to his coronation'] },
  'blog-characters': { art: P('jatayu'), hi: ['मानस के पात्र', 'रामायण के लोग और उनसे मिली सीख'], en: ['Characters', 'The people of the Ramayan'] },
  'blog-manas': { art: P('ashram'), hi: ['मानस चिंतन', 'चौपाइयों का भाव और अर्थ'], en: ['Manas Reflections', 'The meaning behind the chaupais'] },
  'blog-hanuman': { art: P('hanuman-parvat'), pos: '50% 40%', hi: ['हनुमत कथा', 'श्री हनुमान जी के प्रसंग'], en: ['Hanuman Katha', 'Stories of Shri Hanuman'] },
  'blog-festivals': { art: P('rajyabhishek'), hi: ['पर्व और उत्सव', 'राम नवमी, दीपावली, विवाह पंचमी'], en: ['Festivals', 'Ram Navami, Diwali, Vivah Panchami'] },
  'blog-teachings': { art: P('ashram'), hi: ['जीवन संदेश', 'घर-परिवार के लिए राम कथा की सीख'], en: ['Life Lessons', 'What the Ram Katha teaches a family'] },
  'blog-places': { art: P('chitrakoot'), hi: ['राम तीर्थ', 'अयोध्या से रामेश्वरम् तक'], en: ['Sacred Places', 'From Ayodhya to Rameshwaram'] },
  'blog-sadhana': { art: P('chitrakoot-van'), hi: ['साधना और भक्ति', 'नाम जप, पाठ और व्रत'], en: ['Sadhana and Bhakti', 'Naam jap, recitation and vows'] },
};
// one card for every article, with the painting that data/post-art.ts gives it
const artFile = Object.fromEntries([...(await fs.readFile(path.join(root, 'src/data/art.ts'), 'utf8')).matchAll(/^ {2}(\w+): (?:\{ \.\.\.)?p\('([\w-]+)'/gm)].map((m) => [m[1], m[2]]));
for (const [, slug, art] of (await fs.readFile(path.join(root, 'src/data/post-art.ts'), 'utf8')).matchAll(/^ {2}'([\w-]+)': '(\w+)',/gm)) {
  const c = { art: P(artFile[art]) };
  for (const lang of ['hi', 'en']) {
    const md = await fs.readFile(path.join(root, 'src/content/blog', lang, `${slug}.md`), 'utf8').catch(() => null);
    const title = md?.match(/^title: (['"])(.*)\1$/m)?.[2].replace(/''/g, "'");
    if (!title) continue;
    const [head, tail = ''] = title.split(': ');
    c[lang] = [head, tail.charAt(0).toUpperCase() + tail.slice(1)];
  }
  if (c.hi && c.en) cards[`post-${slug}`] = c;
}
for (const [key, c] of Object.entries(cards)) {
  for (const lang of ['hi', 'en']) {
    const [title, sub] = c[lang];
    const buf = await shot(card({ title, sub, art: c.art, pos: c.pos, lang }), 1200, 630, '');
    const name = key === 'default' ? (lang === 'hi' ? 'og-default.jpg' : 'og-default-en.jpg') : path.join('og', `${key}-${lang}.jpg`);
    await sharp(buf).jpeg({ quality: 80, mozjpeg: true }).toFile(pub(name));
  }
}
await browser.close();
console.log('images done');
