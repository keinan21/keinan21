/**
 * Emits `src/data/section-icons.json`: one pixelarticons path per section head,
 * plus the external-link glyph the work rows share.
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
const out = join(root, 'src/data/section-icons.json');

/** Section key -> pixelarticons name. */
const mapping = {
  work: 'briefcase',
  experience: 'suitcase',
  education: 'book-open',
  toolkit: 'terminal',
  awards: 'trophy',
  notes: 'note',
  contact: 'mail',
  external: 'external-link',
};

const pathOf = async (name) => {
  const svg = await readFile(join(iconDir, `${name}.svg`), 'utf8');
  const d = svg.match(/<path[^>]*\sd="([^"]+)"/)?.[1];
  if (!d) throw new Error(`No path in ${name}.svg`);
  return d;
};

const icons = {};
for (const [key, name] of Object.entries(mapping)) {
  icons[key] = { icon: name, d: await pathOf(name) };
}

await mkdir(dirname(out), { recursive: true });
await writeFile(out, `${JSON.stringify(icons, null, 2)}\n`);
console.log(`Wrote ${Object.keys(icons).length} icons to src/data/section-icons.json`);
