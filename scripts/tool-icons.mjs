/**
 * Emits `src/data/tool-icons.json`: one pixelarticons path per toolkit entry.
 * The 24x24 grid is inlined so no icon package ships to the browser.
 *
 *   bun run icons
 *
 * Pixelarticons 2.4.2, MIT, https://pixelarticons.com
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const iconDir = join(root, 'node_modules/pixelarticons/svg');
const out = join(root, 'src/data/tool-icons.json');

/** Toolkit label -> [pixelarticons name, two-letter monogram fallback]. */
const mapping = {
  TypeScript: ['brackets-angle', 'TS'],
  JavaScript: ['script', 'JS'],
  Python: ['snake', 'PY'],
  SQL: ['grid-3x3', 'SQ'],
  React: ['react', 'RE'],
  'Next.js': ['window-frame', 'NX'],
  Astro: ['sparkles', 'AS'],
  'Tailwind CSS': ['wind', 'TW'],
  'HTML/CSS': ['code', 'HC'],
  'Node.js': ['server', 'ND'],
  Express: ['send', 'EX'],
  'REST APIs': ['plug', 'AP'],
  Prisma: ['box', 'PR'],
  PostgreSQL: ['database', 'PG'],
  Supabase: ['cloud', 'SB'],
  'Google Gemini API': ['ai-scan', 'GG'],
  TensorFlow: ['chart-line', 'TF'],
  FastAPI: ['zap', 'FA'],
  Git: ['git-branch', 'GI'],
  Linux: ['linux', 'LX'],
};

const pathOf = async (name) => {
  const svg = await readFile(join(iconDir, `${name}.svg`), 'utf8');
  const d = svg.match(/<path[^>]*\sd="([^"]+)"/)?.[1];
  if (!d) throw new Error(`No path in ${name}.svg`);
  return d;
};

const icons = {};
for (const [label, [name, monogram]] of Object.entries(mapping)) {
  icons[label] = { icon: name, monogram, d: await pathOf(name) };
}

await mkdir(dirname(out), { recursive: true });
await writeFile(out, `${JSON.stringify(icons, null, 2)}\n`);
console.log(`Wrote ${Object.keys(icons).length} icons to src/data/tool-icons.json`);
