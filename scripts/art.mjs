/**
 * Hand-built SVG artwork (no text) used for hero panels, blog category covers,
 * placeholder gallery tiles and backgrounds. Rendered to WebP by process_images.mjs.
 * Every scene is drawn on a 1600×900 canvas.
 */
const W = 1600;
const H = 900;

const svg = (defs, body, bg = '#faf6f1') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>${defs}</defs><rect width="${W}" height="${H}" fill="${bg}"/>${body}</svg>`;

// deterministic pseudo random
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function temple(x, base, w, h, fill) {
  const t = base - h;
  const sp = `M${x - w / 2},${base} C${x - w / 2},${base - h * 0.55} ${x - w * 0.16},${t + h * 0.07} ${x},${t} C${x + w * 0.16},${t + h * 0.07} ${x + w / 2},${base - h * 0.55} ${x + w / 2},${base} Z`;
  const ribs = [0.25, 0.5, 0.75]
    .map((f) => {
      const yy = base - h * f * 0.9;
      const ww = (w / 2) * (1 - f * 0.55);
      return `<path d="M${x - ww},${yy} Q${x},${yy - h * 0.035} ${x + ww},${yy}" stroke="rgba(255,255,255,.08)" stroke-width="3" fill="none"/>`;
    })
    .join('');
  return `<path d="${sp}" fill="${fill}"/>${ribs}
  <ellipse cx="${x}" cy="${t - 4}" rx="${w * 0.12}" ry="${w * 0.045}" fill="${fill}"/>
  <path d="M${x - w * 0.04},${t - 8} Q${x},${t - w * 0.2} ${x + w * 0.04},${t - 8} Z" fill="${fill}"/>
  <line x1="${x}" y1="${t - w * 0.18}" x2="${x}" y2="${t - w * 0.42}" stroke="${fill}" stroke-width="3"/>
  <path d="M${x},${t - w * 0.42} L${x + w * 0.26},${t - w * 0.36} L${x},${t - w * 0.29} Z" fill="#c2571f"/>`;
}

function birds(list, color = '#5a2a14') {
  return list
    .map(([x, y, s]) => `<path d="M${x - 14 * s},${y - 6 * s} Q${x - 6 * s},${y - 10 * s} ${x},${y} Q${x + 6 * s},${y - 10 * s} ${x + 14 * s},${y - 6 * s}" stroke="${color}" stroke-width="${2.4 * s}" fill="none" stroke-linecap="round"/>`)
    .join('');
}

function waves(y0, y1, color, n = 14, seed = 3) {
  const r = rng(seed);
  let out = '';
  for (let i = 0; i < n; i++) {
    const y = y0 + ((y1 - y0) * i) / n + r() * 10;
    const x = r() * W;
    const len = 60 + r() * 160;
    out += `<path d="M${x},${y} q${len / 4},-8 ${len / 2},0 t${len / 2},0" stroke="${color}" stroke-width="${2 + r() * 2}" fill="none" opacity="${0.25 + r() * 0.4}" stroke-linecap="round"/>`;
  }
  return out;
}

function diya(x, y, s = 1, flame = true) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    ${flame ? `<circle cx="0" cy="-52" r="70" fill="url(#glow)"/>` : ''}
    <path d="M-62,-6 Q-60,34 0,40 Q60,34 62,-6 Q30,6 0,6 Q-30,6 -62,-6 Z" fill="#a4532a"/>
    <path d="M-62,-6 Q-30,8 0,8 Q30,8 62,-6 Q30,-18 0,-18 Q-30,-18 -62,-6 Z" fill="#7a3418"/>
    <path d="M40,-8 Q70,-20 78,-12 Q66,-2 46,0 Z" fill="#a4532a"/>
    <path d="M-50,10 Q0,30 50,10" stroke="#e7a35f" stroke-width="4" fill="none" opacity=".7"/>
    ${flame ? `<path d="M0,-96 C14,-70 22,-52 12,-30 C6,-20 -6,-20 -12,-30 C-22,-52 -14,-70 0,-96 Z" fill="url(#flame)"/>
    <path d="M0,-70 C6,-58 8,-48 4,-36 C2,-32 -2,-32 -4,-36 C-8,-48 -6,-58 0,-70 Z" fill="#fff8d6"/>` : ''}
  </g>`;
}

function lotus(x, y, s = 1, c1 = '#e98aa0', c2 = '#c9566f') {
  const petals = [-60, -35, -12, 12, 35, 60]
    .map((a) => `<path d="M0,0 C-22,-40 -14,-92 0,-120 C14,-92 22,-40 0,0 Z" transform="rotate(${a})" fill="${Math.abs(a) > 40 ? c2 : c1}" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`)
    .join('');
  return `<g transform="translate(${x},${y}) scale(${s})">${petals}
    <path d="M0,0 C-10,-44 -6,-98 0,-128 C6,-98 10,-44 0,0 Z" fill="#f6b8c6"/>
    <ellipse cx="0" cy="2" rx="46" ry="10" fill="#7a9a4a"/></g>`;
}

function leaf(x, y, r, rot = 0, c = '#5f8a3c') {
  return `<g transform="translate(${x},${y}) rotate(${rot})"><ellipse rx="${r}" ry="${r * 0.42}" fill="${c}"/><path d="M${-r},0 L${r},0" stroke="#3f6526" stroke-width="2" opacity=".6"/></g>`;
}

function garland(y, sag, color1 = '#f39c12', color2 = '#e67e22', n = 60) {
  let out = '';
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = t * W;
    const yy = y + sag * 4 * t * (1 - t);
    out += `<circle cx="${x}" cy="${yy}" r="17" fill="${i % 2 ? color1 : color2}"/><circle cx="${x}" cy="${yy}" r="7" fill="#c0392b" opacity=".35"/>`;
    if (i % 6 === 3) out += `<path d="M${x},${yy + 16} l-10,34 l10,-8 l10,8 Z" fill="#4e7a2f"/>`;
  }
  return out;
}

function mandala(cx, cy, r, color, op = 0.12) {
  let out = '';
  for (let k = 0; k < 4; k++) {
    const rr = r * (1 - k * 0.2);
    out += `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="${color}" stroke-width="2" opacity="${op}"/>`;
    const n = 12 + k * 6;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      out += `<circle cx="${cx + Math.cos(a) * rr}" cy="${cy + Math.sin(a) * rr}" r="${5 - k}" fill="${color}" opacity="${op}"/>`;
    }
  }
  for (let i = 0; i < 16; i++) {
    out += `<path d="M${cx},${cy} m0,${-r * 0.35} c${r * 0.06},${-r * 0.12} ${r * 0.06},${-r * 0.22} 0,${-r * 0.3} c${-r * 0.06},${r * 0.08} ${-r * 0.06},${r * 0.18} 0,${r * 0.3}" transform="rotate(${(i * 360) / 16} ${cx} ${cy})" fill="${color}" opacity="${op * 1.2}"/>`;
  }
  return out;
}

function sunburst(cx, cy, r0, r1, n, color, op) {
  let out = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2;
    const a1 = a0 + Math.PI / n;
    out += `<path d="M${cx + Math.cos(a0) * r0},${cy + Math.sin(a0) * r0} L${cx + Math.cos((a0 + a1) / 2) * r1},${cy + Math.sin((a0 + a1) / 2) * r1} L${cx + Math.cos(a1) * r0},${cy + Math.sin(a1) * r0} Z" fill="${color}" opacity="${op}"/>`;
  }
  return out;
}

const commonDefs = `
<radialGradient id="glow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".85"/><stop offset=".45" stop-color="#ff9d3b" stop-opacity=".28"/><stop offset="1" stop-color="#ff7b00" stop-opacity="0"/></radialGradient>
<linearGradient id="flame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff6a00"/><stop offset=".55" stop-color="#ffb347"/><stop offset="1" stop-color="#ffe9a8"/></linearGradient>
<filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="blur30"><feGaussianBlur stdDeviation="30"/></filter>`;

export const scenes = {
  /** Ayodhya at dawn on the Saryu — Ram Katha */
  ayodhya() {
    const defs = `${commonDefs}
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8e2b8"/><stop offset=".55" stop-color="#f3b47a"/><stop offset="1" stop-color="#e57c3c"/></linearGradient>
      <linearGradient id="river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eea36a"/><stop offset="1" stop-color="#9e4b25"/></linearGradient>
      <radialGradient id="sun"><stop offset="0" stop-color="#fffbe6"/><stop offset=".6" stop-color="#ffd781"/><stop offset="1" stop-color="#ffb25a"/></radialGradient>`;
    const temples = [
      [180, 640, 120, 230],
      [330, 640, 170, 330],
      [470, 640, 110, 210],
      [610, 640, 90, 170],
      [1260, 640, 130, 250],
      [1410, 640, 180, 340],
      [1540, 640, 100, 190],
    ]
      .map(([x, b, w, h]) => temple(x, b, w, h, '#5a2a14'))
      .join('');
    const body = `<rect width="${W}" height="${H}" fill="url(#sky)"/>
      ${sunburst(930, 560, 150, 900, 36, '#fff4d6', 0.16)}
      <circle cx="930" cy="560" r="260" fill="#ffe2a6" opacity=".35" filter="url(#blur30)"/>
      <circle cx="930" cy="560" r="135" fill="url(#sun)"/>
      <path d="M0,610 Q200,560 400,600 T800,590 T1200,600 T1600,580 V660 H0 Z" fill="#c9733f" opacity=".55"/>
      ${temples}
      <rect x="0" y="636" width="${W}" height="14" fill="#5a2a14"/>
      <rect x="0" y="650" width="${W}" height="10" fill="#6d3519"/>
      <rect x="0" y="660" width="${W}" height="10" fill="#7f4220"/>
      <rect x="0" y="670" width="${W}" height="${H - 670}" fill="url(#river)"/>
      <ellipse cx="930" cy="720" rx="150" ry="14" fill="#ffe3a8" opacity=".55"/>
      <ellipse cx="930" cy="760" rx="110" ry="10" fill="#ffe3a8" opacity=".45"/>
      <ellipse cx="930" cy="800" rx="80" ry="8" fill="#ffe3a8" opacity=".35"/>
      <ellipse cx="930" cy="840" rx="50" ry="6" fill="#ffe3a8" opacity=".25"/>
      ${waves(700, 880, '#ffd9a6', 26, 7)}
      <g transform="translate(1160,770)"><path d="M-90,0 Q0,40 90,0 L70,22 Q0,44 -70,22 Z" fill="#4a210f"/><line x1="10" y1="0" x2="10" y2="-70" stroke="#4a210f" stroke-width="4"/><path d="M10,-70 L60,-20 L10,-12 Z" fill="#f1c27d" opacity=".9"/></g>
      ${birds([[700, 300, 1], [760, 270, 0.8], [820, 320, 0.9], [1120, 250, 0.7], [1180, 280, 0.6]])}`;
    return svg(defs, body);
  },

  /** Row of diyas at evening aarti — festivals */
  diyas() {
    const defs = `${commonDefs}
      <radialGradient id="bgd" cx=".5" cy=".75" r=".8"><stop offset="0" stop-color="#5c2410"/><stop offset=".6" stop-color="#2d1209"/><stop offset="1" stop-color="#170905"/></radialGradient>`;
    const r = rng(11);
    let bokeh = '';
    for (let i = 0; i < 40; i++) bokeh += `<circle cx="${r() * W}" cy="${r() * 520}" r="${10 + r() * 46}" fill="${r() > 0.5 ? '#ffb347' : '#ffd27a'}" opacity="${0.05 + r() * 0.12}" filter="url(#blur8)"/>`;
    const row = [-3, -2, -1, 0, 1, 2, 3].map((k) => diya(800 + k * 205, 700 - Math.cos(k / 3) * 40 + 40, 1.25 - Math.abs(k) * 0.06)).join('');
    let petals = '';
    for (let i = 0; i < 70; i++) petals += `<ellipse cx="${r() * W}" cy="${800 + r() * 100}" rx="${8 + r() * 8}" ry="${5 + r() * 4}" transform="rotate(${r() * 180} ${r() * W} ${850})" fill="${r() > 0.5 ? '#f39c12' : '#e74c3c'}" opacity=".8"/>`;
    const body = `<rect width="${W}" height="${H}" fill="url(#bgd)"/>${bokeh}
      ${garland(-30, 190)}
      <rect x="0" y="770" width="${W}" height="130" fill="#3b1a0c"/>
      <rect x="0" y="770" width="${W}" height="6" fill="#7a3a17" opacity=".7"/>
      ${petals}${row}`;
    return svg(defs, body);
  },

  /** Open pothi of the Manas on a vyas-peeth — scripture */
  pothi() {
    const defs = `${commonDefs}
      <linearGradient id="bgp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6ead9"/><stop offset="1" stop-color="#e9d2b3"/></linearGradient>
      <linearGradient id="page" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff9ec"/><stop offset=".85" stop-color="#f6e7c8"/><stop offset="1" stop-color="#e5cfa4"/></linearGradient>
      <linearGradient id="page2" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff9ec"/><stop offset=".85" stop-color="#f6e7c8"/><stop offset="1" stop-color="#e5cfa4"/></linearGradient>
      <linearGradient id="cloth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c0392b"/><stop offset="1" stop-color="#8e1f14"/></linearGradient>`;
    let lines = '';
    for (let i = 0; i < 9; i++) {
      const y = 360 + i * 34;
      lines += `<path d="M560,${y} Q680,${y - 10} 780,${y + 2}" stroke="#8a5a32" stroke-width="5" opacity=".35" stroke-linecap="round" stroke-dasharray="${40 + (i % 3) * 14} 12"/>`;
      lines += `<path d="M820,${y + 2} Q920,${y - 10} 1040,${y}" stroke="#8a5a32" stroke-width="5" opacity=".35" stroke-linecap="round" stroke-dasharray="${36 + (i % 4) * 10} 12"/>`;
    }
    const body = `<rect width="${W}" height="${H}" fill="url(#bgp)"/>
      ${mandala(800, 420, 520, '#8a5a32', 0.1)}
      <path d="M380,640 L1220,640 L1290,760 L310,760 Z" fill="url(#cloth)"/>
      <path d="M310,760 L1290,760 L1290,790 L310,790 Z" fill="#7a1a10"/>
      <path d="M330,770 L1270,770" stroke="#f1c40f" stroke-width="6" stroke-dasharray="18 10" opacity=".9"/>
      <path d="M520,640 L800,470 L1080,640" stroke="#6d3519" stroke-width="26" fill="none" stroke-linejoin="round"/>
      <path d="M560,640 L800,520 L1040,640" stroke="#8a4a22" stroke-width="12" fill="none"/>
      <path d="M520,330 Q660,300 800,335 L800,610 Q660,580 520,605 Z" fill="url(#page)" stroke="#c9a36a" stroke-width="3"/>
      <path d="M1080,330 Q940,300 800,335 L800,610 Q940,580 1080,605 Z" fill="url(#page2)" stroke="#c9a36a" stroke-width="3"/>
      <rect x="560" y="345" width="200" height="8" fill="#c2571f" opacity=".5"/>
      <rect x="840" y="345" width="200" height="8" fill="#c2571f" opacity=".5"/>
      ${lines}
      <path d="M800,330 L800,615" stroke="#b08850" stroke-width="4"/>
      <path d="M790,330 L790,700 L800,690 L810,700 L810,330 Z" fill="#c0392b"/>
      ${lotus(300, 820, 0.9)}${lotus(1300, 820, 0.9)}
      ${leaf(210, 840, 70, -10)}${leaf(1390, 840, 70, 10)}
      ${diya(1460, 700, 0.8)}${diya(140, 700, 0.8)}`;
    return svg(defs, body);
  },

  /** Kodanda bow and arrow emblem — characters / Shri Ram */
  dhanush() {
    const defs = `${commonDefs}
      <radialGradient id="bgr" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#f7c47c"/><stop offset=".55" stop-color="#e0843f"/><stop offset="1" stop-color="#a5481d"/></radialGradient>
      <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe39a"/><stop offset=".5" stop-color="#d9a441"/><stop offset="1" stop-color="#9c6a1e"/></linearGradient>`;
    const body = `<rect width="${W}" height="${H}" fill="url(#bgr)"/>
      ${sunburst(800, 450, 120, 1100, 48, '#fff2cf', 0.13)}
      ${mandala(800, 450, 380, '#5a2a14', 0.13)}
      <circle cx="800" cy="450" r="300" fill="none" stroke="#fff3d6" stroke-width="3" opacity=".45" stroke-dasharray="4 14"/>
      <g transform="rotate(-28 800 450)">
        <path d="M800,150 C1010,230 1010,670 800,750" stroke="url(#gold)" stroke-width="30" fill="none" stroke-linecap="round"/>
        <path d="M800,150 C1010,230 1010,670 800,750" stroke="#5a2a14" stroke-width="4" fill="none" opacity=".4"/>
        <circle cx="955" cy="450" r="26" fill="#c0392b" stroke="url(#gold)" stroke-width="8"/>
        <path d="M800,150 L800,750" stroke="#fff6dd" stroke-width="4"/>
        <path d="M790,150 l10,-30 l10,30 Z M790,750 l10,30 l10,-30 Z" fill="url(#gold)"/>
        <line x1="560" y1="450" x2="1150" y2="450" stroke="#5a2a14" stroke-width="12" stroke-linecap="round"/>
        <path d="M1150,428 L1215,450 L1150,472 L1162,450 Z" fill="url(#gold)" stroke="#5a2a14" stroke-width="3"/>
        <path d="M560,450 l-40,-26 h40 l28,26 l-28,26 h-40 Z" fill="#c2571f"/>
        <path d="M600,450 l-40,-26 h40 l28,26 l-28,26 h-40 Z" fill="#e0843f"/>
      </g>`;
    return svg(defs, body);
  },

  /** Gada and saffron dhwaja before the Dronagiri — Hanuman */
  gada() {
    const defs = `${commonDefs}
      <linearGradient id="skyh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9d9a3"/><stop offset=".6" stop-color="#f0a35c"/><stop offset="1" stop-color="#cf6a2c"/></linearGradient>
      <radialGradient id="ball" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".45" stop-color="#e0a83e"/><stop offset="1" stop-color="#8a5a1a"/></radialGradient>`;
    const r = rng(5);
    let trees = '';
    for (let i = 0; i < 28; i++) {
      const x = 900 + r() * 700;
      const y = 520 + r() * 90;
      trees += `<path d="M${x},${y} l-${16 + r() * 10},40 h${32 + r() * 20} Z" fill="#6d3519" opacity=".8"/>`;
    }
    const body = `<rect width="${W}" height="${H}" fill="url(#skyh)"/>
      ${sunburst(560, 380, 110, 900, 40, '#fff6dd', 0.14)}
      <circle cx="560" cy="380" r="110" fill="#fff1c9" opacity=".75"/>
      <path d="M700,900 L1040,420 L1180,560 L1300,380 L1600,700 L1600,900 Z" fill="#8a4a22"/>
      <path d="M1040,420 L1110,500 L1060,520 L1000,480 Z M1300,380 L1380,470 L1320,470 Z" fill="#b46a37" opacity=".8"/>
      ${trees}
      <path d="M0,760 Q400,690 800,760 T1600,740 V900 H0 Z" fill="#6d3519"/>
      <g transform="translate(470,180) rotate(18)">
        <rect x="-16" y="180" width="32" height="420" rx="12" fill="#8a5a1a"/>
        <rect x="-26" y="560" width="52" height="40" rx="10" fill="#c79a3c"/>
        <rect x="-24" y="200" width="48" height="26" rx="8" fill="#c79a3c"/>
        <circle cx="0" cy="100" r="120" fill="url(#ball)"/>
        <path d="M-118,100 Q0,70 118,100 M-104,50 Q0,24 104,50 M-104,150 Q0,124 104,150" stroke="#8a5a1a" stroke-width="5" fill="none" opacity=".6"/>
        <path d="M-12,-30 l12,-30 l12,30 Z" fill="#c79a3c"/>
      </g>
      <g transform="translate(1180,120)">
        <line x1="0" y1="0" x2="0" y2="330" stroke="#5a2a14" stroke-width="10" stroke-linecap="round"/>
        <path d="M5,10 C120,30 170,10 260,50 C190,80 150,110 240,150 C150,170 90,140 5,170 Z" fill="#e8641e"/>
        <path d="M5,10 C120,30 170,10 260,50 C190,80 150,110 240,150" stroke="#ffb066" stroke-width="4" fill="none" opacity=".7"/>
      </g>`;
    return svg(defs, body);
  },

  /** Yagya kund with havan flames — seva / havan */
  havan() {
    const defs = `${commonDefs}
      <radialGradient id="bgh" cx=".5" cy=".7" r=".8"><stop offset="0" stop-color="#7a2e10"/><stop offset=".6" stop-color="#3b160a"/><stop offset="1" stop-color="#1d0a05"/></radialGradient>
      <linearGradient id="fire" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff4e00"/><stop offset=".5" stop-color="#ff9a1f"/><stop offset="1" stop-color="#ffe08a" stop-opacity=".2"/></linearGradient>`;
    const r = rng(21);
    let sparks = '';
    for (let i = 0; i < 50; i++) sparks += `<circle cx="${640 + r() * 320}" cy="${120 + r() * 380}" r="${1.5 + r() * 3}" fill="#ffd27a" opacity="${0.3 + r() * 0.6}"/>`;
    const flames = [-110, -60, -20, 25, 70, 115]
      .map((dx, i) => {
        const h = 250 + ((i * 53) % 90);
        return `<path d="M${800 + dx - 50},560 C${800 + dx - 60},${560 - h * 0.5} ${800 + dx - 10},${560 - h * 0.7} ${800 + dx},${560 - h} C${800 + dx + 16},${560 - h * 0.65} ${800 + dx + 60},${560 - h * 0.45} ${800 + dx + 50},560 Z" fill="url(#fire)" opacity=".9"/>`;
      })
      .join('');
    const body = `<rect width="${W}" height="${H}" fill="url(#bgh)"/>
      <circle cx="800" cy="420" r="380" fill="url(#glow)" opacity=".9"/>
      <path d="M720,300 C640,220 780,180 720,90 M880,280 C960,200 820,150 900,60" stroke="#c9a48a" stroke-width="14" fill="none" opacity=".12" filter="url(#blur8)"/>
      ${flames}${sparks}
      <path d="M520,560 L1080,560 L1040,620 L560,620 Z" fill="#a4532a"/>
      <path d="M480,620 L1120,620 L1080,690 L520,690 Z" fill="#8a4422"/>
      <path d="M440,690 L1160,690 L1120,770 L480,770 Z" fill="#6d3519"/>
      <path d="M520,560 L1080,560" stroke="#f1c27d" stroke-width="5"/>
      <path d="M480,620 L1120,620 M440,690 L1160,690" stroke="#e0a35f" stroke-width="4" opacity=".6"/>
      <g transform="translate(260,640)">
        <path d="M-70,0 C-90,-70 -50,-120 0,-120 C50,-120 90,-70 70,0 C60,40 -60,40 -70,0 Z" fill="#c79a3c"/>
        <rect x="-40" y="-150" width="80" height="34" rx="10" fill="#b5862e"/>
        ${leaf(-30, -170, 40, -60, '#4e7a2f')}${leaf(30, -170, 40, -120, '#4e7a2f')}${leaf(0, -185, 40, -90, '#5f8a3c')}
        <circle cx="0" cy="-205" r="30" fill="#c0392b"/>
        <path d="M-60,-40 Q0,-20 60,-40" stroke="#c0392b" stroke-width="6" fill="none"/>
      </g>
      ${diya(1340, 700, 0.9)}`;
    return svg(defs, body);
  },

  /** Banyan tree of seva and satsang — teachings */
  vat() {
    const defs = `${commonDefs}
      <linearGradient id="bgv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbeedb"/><stop offset="1" stop-color="#f1d7b0"/></linearGradient>`;
    const r = rng(9);
    let canopy = '';
    for (let i = 0; i < 70; i++) {
      const a = r() * Math.PI;
      const rad = 120 + r() * 380;
      const x = 800 + Math.cos(a) * rad * 1.35;
      const y = 380 - Math.sin(a) * rad * 0.55;
      canopy += `<circle cx="${x}" cy="${y}" r="${60 + r() * 70}" fill="${['#4e7a2f', '#5f8a3c', '#6f9a48', '#3f6526'][i % 4]}" opacity=".93"/>`;
    }
    let roots = '';
    for (let i = 0; i < 16; i++) {
      const x = 380 + i * 56 + r() * 20;
      roots += `<path d="M${x},${360 + r() * 40} q${r() * 10 - 5},${150} ${r() * 6 - 3},${330 + r() * 40}" stroke="#7a4a26" stroke-width="${3 + r() * 3}" fill="none" opacity=".7"/>`;
    }
    const people = [-260, -180, -100, 100, 180, 260]
      .map((dx, i) => `<g transform="translate(${800 + dx},770)"><circle cx="0" cy="-70" r="18" fill="#5a2a14"/><path d="M-34,0 Q-30,-52 0,-52 Q30,-52 34,0 Z" fill="${i % 2 ? '#c2571f' : '#e0843f'}"/></g>`)
      .join('');
    const body = `<rect width="${W}" height="${H}" fill="url(#bgv)"/>
      ${sunburst(800, 300, 200, 1000, 40, '#e9b773', 0.12)}
      <path d="M0,780 Q800,720 1600,780 V900 H0 Z" fill="#c9965d"/>
      <path d="M760,780 C770,640 720,520 690,420 L910,420 C880,520 830,640 840,780 Z" fill="#6d3f1e"/>
      <path d="M700,440 C620,400 560,380 470,390 M900,440 C980,400 1040,380 1130,390" stroke="#6d3f1e" stroke-width="30" fill="none" stroke-linecap="round"/>
      ${roots}${canopy}
      <path d="M690,780 h220 v14 h-220 Z" fill="#a4532a"/>
      <rect x="740" y="690" width="120" height="90" rx="8" fill="#8a4a22"/>
      <path d="M780,690 l20,-40 l20,40 Z" fill="#c2571f"/>
      ${people}`;
    return svg(defs, body);
  },

  /** Hills and a parnakuti by the Mandakini — places / Chitrakoot */
  chitrakoot() {
    const defs = `${commonDefs}
      <linearGradient id="skyc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe3e6"/><stop offset=".6" stop-color="#f5dcb5"/><stop offset="1" stop-color="#efc08a"/></linearGradient>
      <linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb9b5"/><stop offset="1" stop-color="#4f7f7e"/></linearGradient>`;
    const r = rng(13);
    let trees = '';
    for (let i = 0; i < 60; i++) {
      const x = r() * W;
      const y = 520 + r() * 120;
      const s = 0.6 + r() * 0.8;
      trees += `<g transform="translate(${x},${y}) scale(${s})"><rect x="-4" y="0" width="8" height="30" fill="#5a3a1e"/><circle cx="0" cy="-10" r="28" fill="${['#3f6526', '#4e7a2f', '#5f8a3c'][i % 3]}"/></g>`;
    }
    const body = `<rect width="${W}" height="${H}" fill="url(#skyc)"/>
      <circle cx="1240" cy="220" r="80" fill="#fff4d6" opacity=".9"/>
      <path d="M0,520 L200,360 L360,460 L560,280 L760,470 L940,340 L1160,480 L1360,320 L1600,500 V700 H0 Z" fill="#7f9a74"/>
      <path d="M0,580 L260,440 L460,540 L700,400 L960,560 L1200,430 L1600,580 V700 H0 Z" fill="#5f7d55"/>
      ${trees}
      <path d="M0,690 Q400,650 800,700 T1600,690 V900 H0 Z" fill="url(#riv)"/>
      ${waves(710, 880, '#e8f3f0', 22, 17)}
      <path d="M0,690 Q400,650 800,700 T1600,690" stroke="#c9b28a" stroke-width="10" fill="none"/>
      <g transform="translate(470,640)">
        <path d="M-130,0 L0,-120 L130,0 Z" fill="#a4783d"/>
        <path d="M-130,0 L0,-120 L130,0" stroke="#6d4a20" stroke-width="8" fill="none"/>
        <rect x="-100" y="0" width="200" height="70" fill="#8a5a32"/>
        <rect x="-26" y="14" width="52" height="56" fill="#3b2414"/>
        <path d="M-120,-10 L0,-112 L120,-10" stroke="#d4b06a" stroke-width="3" fill="none" stroke-dasharray="10 8"/>
      </g>
      ${birds([[900, 230, 1], [960, 200, 0.8], [1010, 250, 0.7]], '#4b4b4b')}`;
    return svg(defs, body);
  },

  /** Lotus pond — sadhana */
  lotusPond() {
    const defs = `${commonDefs}
      <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe6e2"/><stop offset="1" stop-color="#6fa39b"/></linearGradient>`;
    const r = rng(29);
    let pads = '';
    for (let i = 0; i < 18; i++) {
      const x = r() * W;
      const y = 420 + r() * 460;
      const rx = 60 + r() * 70;
      pads += `<g transform="translate(${x},${y})"><ellipse rx="${rx}" ry="${rx * 0.36}" fill="${['#4e7a2f', '#5f8a3c', '#6f9a48'][i % 3]}"/><path d="M0,0 L${rx},-6 L${rx},6 Z" fill="#cfe6e2"/></g>`;
    }
    const body = `<rect width="${W}" height="${H}" fill="url(#water)"/>
      ${waves(380, 880, '#ffffff', 30, 31)}${pads}
      ${lotus(560, 620, 1.3)}${lotus(1060, 560, 1.05, '#f3a7b8', '#d86a84')}${lotus(1360, 760, 0.85)}${lotus(240, 800, 0.8, '#f8f1f3', '#e7c3cc')}
      <circle cx="800" cy="200" r="150" fill="#fff7e6" opacity=".55" filter="url(#blur30)"/>`;
    return svg(defs, body, '#cfe6e2');
  },

  /** Setu — stones over the ocean (Sundar Kand / Lanka) */
  setu() {
    const defs = `${commonDefs}
      <linearGradient id="skys" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d6a8"/><stop offset=".6" stop-color="#eea070"/><stop offset="1" stop-color="#d06d45"/></linearGradient>
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f8a96"/><stop offset="1" stop-color="#20434d"/></linearGradient>`;
    let stones = '';
    for (let i = 0; i < 22; i++) {
      const t = i / 21;
      const x = 80 + t * 1440;
      const y = 820 - Math.sin(t * Math.PI) * 70 - t * 220;
      const s = 1 - t * 0.6;
      stones += `<ellipse cx="${x}" cy="${y}" rx="${64 * s}" ry="${26 * s}" fill="#8a7a66"/><ellipse cx="${x - 10 * s}" cy="${y - 8 * s}" rx="${40 * s}" ry="${12 * s}" fill="#b3a28a"/>`;
    }
    const body = `<rect width="${W}" height="${H}" fill="url(#skys)"/>
      <circle cx="1220" cy="420" r="110" fill="#fff1c9" opacity=".85"/>
      <path d="M1300,520 L1380,430 L1440,470 L1520,400 L1600,460 V540 H1300 Z" fill="#7a4a2a"/>
      <rect y="520" width="${W}" height="${H - 520}" fill="url(#sea)"/>
      ${waves(540, 880, '#d9f0f2', 34, 41)}
      ${stones}
      ${birds([[600, 260, 1], [650, 230, 0.8], [700, 280, 0.7]])}`;
    return svg(defs, body);
  },

  /** Warm sepia paper texture for CTA bands */
  texture() {
    const defs = `<filter id="n" x="0" y="0"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .2  0 0 0 0 .08  0 0 0 .18 0"/></filter>
      <radialGradient id="vg" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#8a5a32" stop-opacity="0"/><stop offset="1" stop-color="#3b1a0c" stop-opacity=".55"/></radialGradient>
      <linearGradient id="bgt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a3f1c"/><stop offset=".5" stop-color="#9c5a2c"/><stop offset="1" stop-color="#5e2c12"/></linearGradient>`;
    const body = `<rect width="${W}" height="${H}" fill="url(#bgt)"/>${mandala(1300, 450, 520, '#f6d9a8', 0.09)}${mandala(250, 300, 300, '#f6d9a8', 0.07)}
      <rect width="${W}" height="${H}" filter="url(#n)"/><rect width="${W}" height="${H}" fill="url(#vg)"/>`;
    return svg(defs, body, '#7a3f1c');
  },
};

export const SCENE_NAMES = Object.keys(scenes);
