// Builds the TBSL Media sunrise logo as SVG (text converted to outlines) + PNG/JPG exports.
// usage: node logo.mjs <outdir>
import fs from 'node:fs';
import opentype from 'opentype.js';
import sharp from 'sharp';

const out = process.argv[2];
const fsrc = (p) => opentype.parse(fs.readFileSync(new URL(`./node_modules/@fontsource/${p}`, import.meta.url)).buffer);
const serif = fsrc('newsreader/files/newsreader-latin-600-normal.woff');
const serifItalic = fsrc('newsreader/files/newsreader-latin-400-italic.woff');
const sans = fsrc('manrope/files/manrope-latin-700-normal.woff');

const C = { green: '#03532f', gold: '#c49a55', goldSoft: '#ddbf86', cream: '#fbf8f0', ink: '#012716' };

/** Lay out text glyph by glyph with tracking (in em) and kerning; returns {d, w, box}. */
function text(font, str, size, tracking = 0) {
  let x = 0, d = '', prev = null;
  const scale = size / font.unitsPerEm;
  for (const ch of str) {
    const g = font.charToGlyph(ch);
    if (prev) x += font.getKerningValue(prev, g) * scale;
    d += g.getPath(x, 0, size).toPathData(2);
    x += g.advanceWidth * scale + tracking * size;
    prev = g;
  }
  const w = x - tracking * size;
  const box = new opentype.Path(); // bounding box from combined path
  const p = opentype.Path.prototype;
  const tmp = font.getPath(str, 0, 0, size); // close enough for vertical metrics
  const bb = tmp.getBoundingBox();
  return { d, w, top: bb.y1, bottom: bb.y2 };
}

/** The mark: a half sun rising on the horizon, with rays. Drawn in a 120 x 72 box. */
function mark({ sun = C.gold, ray = C.gold, line = C.green, reflections = true } = {}) {
  const cx = 60, cy = 50, r = 20;
  const rays = [];
  const angles = [12, 36, 60, 90, 120, 144, 168];
  angles.forEach((a, i) => {
    const rad = (a * Math.PI) / 180;
    const r1 = r + 7, r2 = r + (a === 90 ? 19 : i % 2 ? 13 : 16);
    const p = (rr) => [cx + rr * Math.cos(rad), cy - rr * Math.sin(rad)].map((n) => n.toFixed(2)).join(' ');
    rays.push(`<path d="M${p(r1)} L${p(r2)}"/>`);
  });
  return `
    <g transform="translate(${-MARK_X0} 0)">
      <path d="M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy} Z" fill="${sun}"/>
      <g stroke="${ray}" stroke-width="2.8" stroke-linecap="round" fill="none">${rays.join('')}</g>
      <g stroke="${line}" stroke-linecap="round" fill="none">
        <path d="M22 ${cy + 5} L98 ${cy + 5}" stroke-width="3.4"/>
        ${reflections ? `<path d="M38 ${cy + 12.5} L82 ${cy + 12.5}" stroke-width="2.6" opacity=".55"/>
        <path d="M51 ${cy + 19} L69 ${cy + 19}" stroke-width="2.2" opacity=".3"/>` : ''}
      </g>
    </g>`;
}
const MARK_X0 = 20, MARK_W = 80, MARK_TOP = 50 - 20 - 19 - 2, MARK_BOTTOM = 50 + 19 + 2; // ink bounds of mark

const svg = (w, h, body, bg) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w.toFixed(1)} ${h.toFixed(1)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" role="img" aria-label="TBSL Media">${bg ? `<rect width="100%" height="100%" fill="${bg}"/>` : ''}${body}</svg>\n`;

// ---------- wordmark pieces ----------
function wordmark({ word = C.green, media = C.gold } = {}, size = 100) {
  const t = text(serif, 'TBSL', size, 0.02);
  const m = text(sans, 'MEDIA', size * 0.2, 0.62);
  const capH = -t.top;                      // height of TBSL above baseline
  const gap = size * 0.2;
  const mY = gap + -m.top;                  // MEDIA baseline below TBSL baseline
  const w = Math.max(t.w, m.w);
  return {
    w, h: capH + mY,
    draw: (x, y) => // y = top of TBSL
      `<path transform="translate(${(x + (w - t.w) / 2).toFixed(2)} ${(y + capH).toFixed(2)})" d="${t.d}" fill="${word}"/>` +
      `<path transform="translate(${(x + (w - m.w) / 2).toFixed(2)} ${(y + capH + mY).toFixed(2)})" d="${m.d}" fill="${media}"/>`,
  };
}

function horizontal(colors) {
  const wm = wordmark(colors, 100);
  const s = (wm.h * 1.05) / (MARK_BOTTOM - MARK_TOP); // mark as tall as the wordmark
  const markW = MARK_W * s, gap = 26, pad = 4;
  const H = wm.h + pad * 2, W = markW + gap + wm.w + pad * 2;
  const my = pad + (wm.h - (MARK_BOTTOM - MARK_TOP) * s) / 2 - MARK_TOP * s;
  return svg(W, H, `<g transform="translate(${pad} ${my.toFixed(2)}) scale(${s.toFixed(4)})">${mark(colors)}</g>` + wm.draw(pad + markW + gap, pad));
}

function stacked(colors, { bg, tagline } = {}) {
  const wm = wordmark(colors, 100);
  const s = (wm.w * 0.62) / MARK_W;
  const markH = (MARK_BOTTOM - MARK_TOP) * s, gap = 26, pad = 6;
  let tl = null, tlGap = 34;
  if (tagline) tl = text(serifItalic, tagline, 30, 0.01);
  const W = Math.max(wm.w, tl ? tl.w : 0) + pad * 2;
  const H = markH + gap + wm.h + (tl ? tlGap - tl.top : 0) + pad * 2;
  let body = `<g transform="translate(${((W - MARK_W * s) / 2).toFixed(2)} ${(pad - MARK_TOP * s).toFixed(2)}) scale(${s.toFixed(4)})">${mark(colors)}</g>`;
  body += wm.draw((W - wm.w) / 2, pad + markH + gap);
  if (tl) body += `<path transform="translate(${((W - tl.w) / 2).toFixed(2)} ${(pad + markH + gap + wm.h + tlGap - tl.top).toFixed(2)})" d="${tl.d}" fill="${C.green}" opacity=".8"/>`;
  return { svg: svg(W, H, body, bg), W, H };
}

// favicon: gold sun on deep green tile
function icon() {
  const size = 120, s = (size - 22) / MARK_W;
  const y = (size - (50 + 7 - MARK_TOP) * s) / 2 - MARK_TOP * s;
  return svg(size, size,
    `<rect width="${size}" height="${size}" rx="26" fill="${C.green}"/>` +
    `<g transform="translate(${((size - MARK_W * s) / 2).toFixed(2)} ${y.toFixed(2)}) scale(${s})">${mark({ sun: C.goldSoft, ray: C.goldSoft, line: C.cream, reflections: false })}</g>`);
}

fs.mkdirSync(out, { recursive: true });
const write = (name, s) => fs.writeFileSync(`${out}/${name}`, s);

write('logo.svg', horizontal());
write('logo-light.svg', horizontal({ word: C.cream, media: C.goldSoft, sun: C.goldSoft, ray: C.goldSoft, line: C.cream }));
const st = stacked();
write('logo-stacked.svg', st.svg);
write('mark.svg', svg(MARK_W, MARK_BOTTOM - MARK_TOP, `<g transform="translate(0 ${-MARK_TOP})">${mark()}</g>`));
write('favicon.svg', icon());

await sharp(Buffer.from(icon())).resize(512, 512).png().toFile(`${out}/favicon.png`);
await sharp(Buffer.from(icon())).resize(180, 180).png().toFile(`${out}/apple-touch-icon.png`);

// share image 1200x630 on cream
const share = stacked({}, { tagline: 'The Beautiful Side of Life, for the family' });
const k = Math.min(1000 / share.W, 470 / share.H);
const logoPng = await sharp(Buffer.from(share.svg)).resize(Math.round(share.W * k * 2)).png().toBuffer();
const meta = await sharp(logoPng).metadata();
await sharp({ create: { width: 2400, height: 1260, channels: 3, background: C.cream } })
  .composite([{ input: logoPng, left: Math.round((2400 - meta.width) / 2), top: Math.round((1260 - meta.height) / 2) }])
  .png().toBuffer().then((b) => sharp(b).resize(1200, 630).jpeg({ quality: 88 }).toFile(`${out}/og.jpg`));

// preview sheet
const prev = [
  ['logo.svg', 900], ['logo-stacked.svg', 520], ['favicon.svg', 160],
];
const tiles = [];
let y = 40;
for (const [f, w] of prev) {
  const b = await sharp(fs.readFileSync(`${out}/${f}`)).resize(w).png().toBuffer();
  const m = await sharp(b).metadata();
  tiles.push({ input: b, left: 60, top: y }); y += m.height + 50;
}
const dark = await sharp(fs.readFileSync(`${out}/logo-light.svg`)).resize(600).png().toBuffer();
const dm = await sharp(dark).metadata();
const darkTile = await sharp({ create: { width: dm.width + 80, height: dm.height + 80, channels: 3, background: C.ink } }).composite([{ input: dark, left: 40, top: 40 }]).png().toBuffer();
tiles.push({ input: darkTile, left: 60, top: y }); y += dm.height + 120;
await sharp({ create: { width: 1400, height: y + 20, channels: 3, background: C.cream } }).composite(tiles).png().toFile(`${out}/preview.png`);
console.log('done');
