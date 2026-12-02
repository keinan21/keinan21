#!/usr/bin/env node
/**
 * Social cards for the portfolio.
 *
 * Renders public/og.png (Indonesian) and public/og-en.png (English) at
 * 1200x630, then flattens and normalises them to sRGB PNG with sharp.
 *
 * The type is set from the real woff2 files in public/fonts, through a
 * headless Chrome page loaded from disk. Positions are absolute and the
 * type metrics are asserted after load, so a font that silently falls back
 * fails the build instead of shipping a Georgia name card.
 *
 * Deterministic: fixed viewport, fixed strings, no network, no timers.
 * Run: node scripts/og.mjs
 */
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const OUT = join(ROOT, 'public');

/* ---------- the system ---------- */
const PAPER = '#f2f2ec';
const INK = '#0e0e12';
const INK_2 = '#2a2a30';
const MUTED = '#5a5a62';
const RULE = '#d5d5cc'; // src/styles/tokens.css --rule
const SIGNAL = '#b11226';

const W = 1200;
const H = 630;
const PAD = 80;

/* Type, at the sizes the card is drawn at. Everything sits on one left
 * margin; the name carries the card, the mono register closes it. */
const TYPE = {
  name: 144, // Instrument Serif italic
  lede: 36, // Instrument Serif
  role: 22, // Departure Mono
  meta: 22, // Departure Mono
};

/* Baselines and ink boxes, worked out from the font metrics measured in
 * Chrome (Instrument Serif: asc .993/desc .311 em; Departure Mono: 1/0.273).
 * The numbers below are the resolved layout, not guesses. */
const LAYOUT = {
  markTop: 80,
  markSize: { w: 60, h: 50 }, // the favicon's ink box (48x40) at 1.25: 5px pixels
  metaTop: 94, // baseline 113, cap centre 105 = the mark's optical centre
  ruleTop: 168,
  name1Top: 188, // baseline 309, ascender ink 202
  name2Top: 317.6, // baseline 438.6, 0.9 line
  roleTop: 472.5, // baseline 491.5, ink 475.5
  ledeTop: 520, // baseline 550.5, ink 523.5-558.5
};

const COPY = {
  id: {
    lang: 'id',
    name: ['Muhammad Yusuf', 'Sintara'],
    role: 'Mahasiswa Teknik Komputer · Universitas Diponegoro',
    lede: 'Aplikasi web dan AI terapan.',
    meta: 'sana · worksafe ai · rlc',
  },
  en: {
    lang: 'en',
    name: ['Muhammad Yusuf', 'Sintara'],
    role: 'Computer Engineering Student · Universitas Diponegoro',
    lede: 'Web applications and applied AI.',
    meta: 'sana · worksafe ai · rlc',
  },
};

/* Expected ink widths at 144px, measured from the shipped italic file. A
 * fallback serif measures nothing like this, so the check doubles as the
 * "real font, not Georgia" gate. */
const EXPECTED_NAME_WIDTH = 970.56;

const fontUrl = (file) =>
  pathToFileURL(join(ROOT, 'public', 'fonts', file)).href;

const page = (copy) => `<!doctype html>
<html lang="${copy.lang}">
<head>
<meta charset="utf-8">
<title>og</title>
<style>
  @font-face {
    font-family: 'Instrument Serif';
    src: url('${fontUrl('instrument-serif-regular.woff2')}') format('woff2');
    font-weight: 400; font-style: normal;
  }
  @font-face {
    font-family: 'Instrument Serif';
    src: url('${fontUrl('instrument-serif-italic.woff2')}') format('woff2');
    font-weight: 400; font-style: italic;
  }
  @font-face {
    font-family: 'Departure Mono';
    src: url('${fontUrl('departure-mono-regular.woff2')}') format('woff2');
    font-weight: 400; font-style: normal;
  }
  :root {
    --paper: ${PAPER};
    --ink: ${INK};
    --ink-2: ${INK_2};
    --muted: ${MUTED};
    --rule: ${RULE};
    --signal: ${SIGNAL};
  }
  html, body {
    margin: 0; padding: 0; width: ${W}px; height: ${H}px;
    background: var(--paper); overflow: hidden;
  }
  body {
    color: var(--ink);
    font-family: 'Instrument Serif', serif;
    font-kerning: normal;
    font-variant-ligatures: none;
    font-synthesis: none;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }
  .card { position: relative; width: ${W}px; height: ${H}px; }
  .mark { position: absolute; left: ${PAD}px; top: ${LAYOUT.markTop}px; display: block; }
  .meta {
    position: absolute; right: ${PAD}px; top: ${LAYOUT.metaTop}px; margin: 0;
    font-family: 'Departure Mono', monospace;
    font-size: ${TYPE.meta}px; line-height: 1; font-weight: 400;
    color: var(--muted); white-space: nowrap;
  }
  .rule {
    position: absolute; left: ${PAD}px; right: ${PAD}px; top: ${LAYOUT.ruleTop}px;
    height: 1px; background: var(--rule);
  }
  .name {
    position: absolute; margin: 0; white-space: nowrap;
    font-family: 'Instrument Serif', serif; font-style: italic;
    font-size: ${TYPE.name}px; font-weight: 400; line-height: 1;
    letter-spacing: 0; color: var(--ink);
  }
  .name-1 { left: ${PAD + 7}px; top: ${LAYOUT.name1Top}px; }
  .name-2 { left: ${PAD}px; top: ${LAYOUT.name2Top}px; }
  .role {
    position: absolute; left: ${PAD}px; top: ${LAYOUT.roleTop}px; margin: 0;
    font-family: 'Departure Mono', monospace;
    font-size: ${TYPE.role}px; line-height: 1; font-weight: 400;
    color: var(--muted); white-space: nowrap;
  }
  .lede {
    position: absolute; left: ${PAD}px; top: ${LAYOUT.ledeTop}px; margin: 0;
    font-family: 'Instrument Serif', serif;
    font-size: ${TYPE.lede}px; line-height: 1; font-weight: 400;
    color: var(--ink-2); white-space: nowrap;
  }
</style>
</head>
<body>
  <div class="card">
    <svg class="mark" viewBox="8 12 48 40" width="${LAYOUT.markSize.w}" height="${LAYOUT.markSize.h}"
         shape-rendering="crispEdges" aria-hidden="true">
      <g fill="${INK}">
        <rect x="8" y="12" width="12" height="4"/>
        <rect x="12" y="16" width="12" height="4"/>
        <rect x="16" y="20" width="12" height="4"/>
        <rect x="20" y="24" width="12" height="4"/>
        <rect x="24" y="28" width="12" height="4"/>
        <rect x="24" y="32" width="12" height="4"/>
        <rect x="20" y="36" width="12" height="4"/>
        <rect x="16" y="40" width="12" height="4"/>
        <rect x="12" y="44" width="12" height="4"/>
        <rect x="8" y="48" width="12" height="4"/>
      </g>
      <rect x="40" y="44" width="16" height="8" fill="${SIGNAL}"/>
    </svg>
    <p class="meta">${copy.meta}</p>
    <div class="rule"></div>
    <h1 class="name name-1">${copy.name[0]}</h1>
    <p class="name name-2">${copy.name[1]}</p>
    <p class="role">${copy.role}</p>
    <p class="lede">${copy.lede}</p>
  </div>
</body>
</html>`;

/* ---------- headless chrome ---------- */
async function openChrome() {
  const dir = mkdtempSync(join(tmpdir(), 'og-card-'));
  const bin = process.env.CHROME ?? 'google-chrome';
  const child = spawn(
    bin,
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      '--force-color-profile=srgb',
      '--disable-lcd-text',
      '--remote-debugging-port=0',
      `--user-data-dir=${dir}`,
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  );

  let port = '';
  for (let i = 0; i < 120 && !port; i += 1) {
    try {
      port = readFileSync(join(dir, 'DevToolsActivePort'), 'utf8').split('\n')[0];
    } catch {
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  if (!port) throw new Error('Chrome never opened its debugging port');

  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const target = targets.find((t) => t.type === 'page');
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((ok, fail) => {
    ws.addEventListener('open', ok, { once: true });
    ws.addEventListener('error', fail, { once: true });
  });

  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
  });
  const send = (method, params = {}) =>
    new Promise((ok) => {
      const n = ++id;
      pending.set(n, ok);
      ws.send(JSON.stringify({ id: n, method, params }));
    });

  const close = async () => {
    ws.close();
    child.kill();
    rmSync(dir, { recursive: true, force: true });
  };

  return { send, close, dir };
}

async function render(copy) {
  const html = page(copy);
  const chrome = await openChrome();
  const htmlPath = join(chrome.dir, `og-${copy.lang}.html`);
  writeFileSync(htmlPath, html);
  try {
    await chrome.send('Page.enable');
    await chrome.send('Emulation.setDeviceMetricsOverride', {
      width: W, height: H, deviceScaleFactor: 1, mobile: false,
    });
    await chrome.send('Page.navigate', {
      url: pathToFileURL(htmlPath).href,
    });
    await new Promise((r) => setTimeout(r, 250));

    const probe = await chrome.send('Runtime.evaluate', {
      expression: `(async () => {
        await document.fonts.ready;
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const box = (sel) => {
          const r = document.querySelector(sel).getBoundingClientRect();
          return { l: +r.left.toFixed(2), r: +r.right.toFixed(2), t: +r.top.toFixed(2), b: +r.bottom.toFixed(2) };
        };
        const ctx = document.createElement('canvas').getContext('2d');
        ctx.font = 'italic ${TYPE.name}px "Instrument Serif"';
        const name = ctx.measureText(${JSON.stringify(copy.name[0])});
        return {
          fonts: {
            display: document.fonts.check('italic ${TYPE.name}px "Instrument Serif"'),
            prose: document.fonts.check('${TYPE.lede}px "Instrument Serif"'),
            mono: document.fonts.check('${TYPE.role}px "Departure Mono"'),
          },
          nameWidth: +name.width.toFixed(2),
          nameInk: {
            l: +(name.actualBoundingBoxLeft).toFixed(2),
            r: +(name.actualBoundingBoxRight).toFixed(2),
          },
          boxes: {
            mark: box('.mark'), meta: box('.meta'), name1: box('.name-1'),
            name2: box('.name-2'), role: box('.role'), lede: box('.lede'),
          },
        };
      })()`,
      awaitPromise: true,
      returnByValue: true,
    });

    const info = probe.result?.result?.value;
    if (process.env.OG_DEBUG) console.log(JSON.stringify(info, null, 1));
    if (!info) throw new Error('probe failed: ' + JSON.stringify(probe.result));
    assertCard(copy, info);

    const shot = await chrome.send('Page.captureScreenshot', {
      format: 'png',
      fromSurface: true,
      captureBeyondViewport: false,
      clip: { x: 0, y: 0, width: W, height: H, scale: 1 },
    });
    if (!shot.result?.data) throw new Error('screenshot failed');
    return { png: Buffer.from(shot.result.data, 'base64'), info };
  } finally {
    await chrome.close();
  }
}

function assertCard(copy, info) {
  for (const [face, ok] of Object.entries(info.fonts)) {
    if (!ok) throw new Error(`[${copy.lang}] ${face} face did not load`);
  }
  if (Math.abs(info.nameWidth - EXPECTED_NAME_WIDTH) > 1) {
    throw new Error(
      `[${copy.lang}] name measured ${info.nameWidth}px, expected ${EXPECTED_NAME_WIDTH}px — the italic file is not the one rendering`,
    );
  }
  const safe = 64;
  const ink = {
    left: info.boxes.name1.l - info.nameInk.l,
    right: info.boxes.name1.l + info.nameInk.r,
    top: info.boxes.name1.t,
    bottom: info.boxes.lede.b,
  };
  for (const [side, value] of Object.entries(ink)) {
    const bad =
      side === 'left' ? value < safe
      : side === 'right' ? value > W - safe
      : side === 'top' ? value < safe
      : value > H - safe;
    if (bad) throw new Error(`[${copy.lang}] content breaks the ${safe}px safe margin on ${side}: ${value}`);
  }
}

async function main() {
  const written = [];
  for (const [key, copy] of Object.entries(COPY)) {
    const { png, info } = await render(copy);
    const file = join(OUT, key === 'id' ? 'og.png' : `og-${key}.png`);

    const card = sharp(png)
      .flatten({ background: PAPER })
      .toColourspace('srgb')
      .removeAlpha();
    const meta = await card.metadata();

    await sharp(png)
      .flatten({ background: PAPER })
      .toColourspace('srgb')
      .removeAlpha()
      .png({ compressionLevel: 9, adaptiveFiltering: true, effort: 10, palette: false })
      .toFile(file);

    const { size } = statSync(file);
    const out = await sharp(file).metadata();
    if (out.width !== W || out.height !== H) throw new Error(`${file}: wrong size`);
    if (out.hasAlpha) throw new Error(`${file}: still has alpha`);
    if (size > 300 * 1024) throw new Error(`${file}: ${size} bytes, over the 300 KB budget`);

    written.push({
      file: file.replace(ROOT + '/', ''),
      size,
      nameWidth: info.nameWidth,
      boxes: info.boxes,
      alpha: out.hasAlpha,
      srcHasAlpha: meta.hasAlpha,
    });
  }

  for (const row of written) {
    console.log(
      `${row.file}  ${(row.size / 1024).toFixed(1)} KB  ${W}x${H}  sRGB  name ${row.nameWidth}px`,
    );
  }
}

await main();
