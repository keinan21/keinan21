/* The hero name, pixelated.
 *
 * The real text stays in the DOM (selectable, indexable, and the no-JS face).
 * This draws the same string into a small offscreen canvas, then blows it back
 * up with smoothing off, so every block is BLOCK CSS pixels wide. The block is
 * rounded to a whole number of device pixels first, so it stays crisp on a 1x,
 * 1.5x or 2x screen and the type reads the same size on all of them.
 *
 * Canvas rather than an SVG filter: a filter reads the element's bbox, so its
 * block size drifts with the type size.
 *
 * Line breaks are read back from the DOM rather than guessed, so the canvas
 * wraps exactly where the text does at every width.
 */

const BLOCK = 3;
// Coverage below this becomes paper, above it becomes ink: two colours, no grey.
const CUTOFF = 90;
// A few CSS pixels of bleed so an italic overhang is never cropped.
const BLEED = 4;

function linesFromDom(node: Text): string[] {
  const lines: string[] = [];
  const range = document.createRange();
  let line = '';
  let top: number | null = null;

  for (let index = 0; index < node.length; index += 1) {
    range.setStart(node, index);
    range.setEnd(node, index + 1);
    const rect = range.getClientRects()[0];
    if (rect) {
      const next = Math.round(rect.top);
      if (top !== null && next !== top) {
        lines.push(line);
        line = '';
      }
      top = next;
    }
    line += node.data[index];
  }

  if (line) lines.push(line);
  return lines.map((value) => value.trim()).filter(Boolean);
}

function paint(host: HTMLElement): void {
  const text = host.querySelector<HTMLElement>('.hero__name-text');
  const canvas = host.querySelector('canvas');
  if (!text || !canvas) return;
  const node = text.firstChild;
  if (!(node instanceof Text) || !node.length) return;

  const box = host.getBoundingClientRect();
  const cssWidth = Math.round(box.width);
  const cssHeight = Math.round(box.height);
  if (!cssWidth || !cssHeight) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const width = Math.max(1, Math.round((cssWidth + BLEED * 2) * dpr));
  const height = Math.max(1, Math.round((cssHeight + BLEED * 2) * dpr));

  // One block, snapped to whole device pixels: 3 CSS px at 1x, 6 at 2x.
  const block = Math.max(2, Math.round(BLOCK * dpr));

  const style = getComputedStyle(host);
  const size = parseFloat(style.fontSize);
  const lineHeight = parseFloat(style.lineHeight) || size * 1.15;
  const origin = (BLEED * dpr) / block;

  // One cell of the small canvas becomes one block of the big one.
  const off = document.createElement('canvas');
  off.width = Math.max(1, Math.ceil(width / block));
  off.height = Math.max(1, Math.ceil(height / block));
  const small = off.getContext('2d');
  if (!small) return;

  small.font = `italic 400 ${(size * dpr) / block}px ${style.fontFamily}`;
  small.textBaseline = 'alphabetic';
  small.fillStyle = style.color;

  const lines = linesFromDom(node);
  const metrics = small.measureText('H');
  const ascent = metrics.fontBoundingBoxAscent || ((size * dpr) / block) * 0.8;
  const descent = metrics.fontBoundingBoxDescent || 0;
  const lineBox = (lineHeight * dpr) / block;
  const baseline = (lineBox - (ascent + descent)) / 2 + ascent;

  lines.forEach((line, index) => {
    small.fillText(line, origin, origin + baseline + index * lineBox);
  });

  // Drop the antialiased greys so the upscaled blocks stay ink-or-paper.
  const tone = style.color.match(/\d+/g)?.map(Number) ?? [14, 14, 18];
  const image = small.getImageData(0, 0, off.width, off.height);
  const data = image.data;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] >= CUTOFF) {
      data[i] = tone[0];
      data[i + 1] = tone[1];
      data[i + 2] = tone[2];
      data[i + 3] = 255;
    } else {
      data[i + 3] = 0;
    }
  }
  small.putImageData(image, 0, 0);

  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(off, 0, 0, off.width, off.height, 0, 0, width, height);

  host.classList.add('is-pixelated');
}

export function initPixelName(): void {
  const host = document.querySelector<HTMLElement>('.hero__name');
  if (!host || host.dataset.pixelBound) return;
  host.dataset.pixelBound = 'true';

  const draw = () => paint(host);

  const ready = async () => {
    const style = getComputedStyle(host);
    try {
      await document.fonts.load(`${style.fontStyle} ${style.fontSize} ${style.fontFamily}`);
    } catch (error) {}
    await document.fonts.ready;
    draw();
  };

  ready();

  let timer = 0;
  const later = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(draw, 150);
  };
  window.addEventListener('resize', later);

  if ('ResizeObserver' in window) {
    new ResizeObserver(later).observe(host);
  }
}
