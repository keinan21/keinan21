#!/usr/bin/env node
/**
 * Translate Indonesian blog posts into English.
 *
 * Reads `src/content/blog/<slug>.md` (lang: id), writes
 * `src/content/blog/en/<slug>.md` (lang: en) with the same pubDate, tags and
 * draft flag. Posts that already have a translation are skipped.
 *
 * Usage:
 *   GEMINI_API_KEY=... bun run translate          # only missing translations
 *   GEMINI_API_KEY=... bun run translate --force  # re-translate everything
 *
 * The key comes from Google AI Studio (free tier, no card required):
 * https://aistudio.google.com/apikey
 */
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BLOG_DIR = path.join(ROOT, 'src/content/blog');
const EN_DIR = path.join(BLOG_DIR, 'en');

const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = process.env.GEMINI_MODEL ?? 'gemini-2.5-flash';
const FORCE = process.argv.includes('--force');

const SYSTEM = `You translate Indonesian technical blog writing into natural, idiomatic English.
Preserve the Markdown exactly: headings, lists, bold, blockquotes, links, HTML tags such as <figure>, <img> and <figcaption>, image paths, and code blocks.
Translate only the visible prose. Keep numbers, names, product names, and URLs unchanged.
Return the translation only: no preface, no notes, no code fences.`;

if (!API_KEY) {
  console.error('Missing GEMINI_API_KEY.\nCreate a free key at https://aistudio.google.com/apikey, then run:\n  GEMINI_API_KEY=... bun run translate');
  process.exit(1);
}

const stripFences = (text) => {
  const trimmed = text.trim();
  if (!trimmed.startsWith('```')) return trimmed;
  return trimmed.replace(/^```[a-zA-Z]*\n/, '').replace(/\n```$/, '').trim();
};

async function translate(text) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM }] },
        contents: [{ role: 'user', parts: [{ text }] }],
        generationConfig: { temperature: 0.2 },
      }),
    },
  );

  if (!response.ok) {
    throw new Error(`Gemini API ${response.status}: ${(await response.text()).slice(0, 400)}`);
  }

  const data = await response.json();
  const parts = data.candidates?.[0]?.content?.parts ?? [];
  const output = parts.map((part) => part.text ?? '').join('');
  if (!output.trim()) throw new Error('Gemini returned an empty translation');
  return stripFences(output);
}

const unquote = (value) => {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith("'") && trimmed.endsWith("'")) ||
    (trimmed.startsWith('"') && trimmed.endsWith('"'))
  ) {
    return trimmed.slice(1, -1).replace(/''/g, "'").replace(/\\"/g, '"');
  }
  return trimmed;
};

const yamlString = (value) => `'${value.replace(/'/g, "''")}'`;

const field = (frontmatter, name) => {
  const match = frontmatter.match(new RegExp(`^${name}:\\s*(.*)$`, 'm'));
  return match ? match[1] : undefined;
};

async function translatePost(file) {
  const source = await readFile(path.join(BLOG_DIR, file), 'utf8');
  const match = source.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error('missing frontmatter');

  const [, frontmatter, body] = match;
  const slug = file.replace(/\.md$/, '');
  const target = path.join(EN_DIR, `${slug}.md`);

  if (!FORCE) {
    try {
      await readFile(target, 'utf8');
      return { slug, skipped: true };
    } catch {}
  }

  const title = unquote(field(frontmatter, 'title') ?? slug);
  const description = unquote(field(frontmatter, 'description') ?? '');

  const [titleEn, descriptionEn, bodyEn] = await Promise.all([
    translate(`Translate this blog post title into English. Return only the title.\n\n${title}`),
    translate(
      `Translate this blog post summary into English, one or two sentences. Return only the summary.\n\n${description}`,
    ),
    translate(body),
  ]);

  const written = [
    '---',
    `title: ${yamlString(titleEn.replace(/\n+/g, ' '))}`,
    `description: ${yamlString(descriptionEn.replace(/\n+/g, ' '))}`,
    `pubDate: ${unquote(field(frontmatter, 'pubDate') ?? '')}`,
    `tags: ${field(frontmatter, 'tags') ?? '[]'}`,
    "lang: 'en'",
    `translatedFrom: '${slug}'`,
    `draft: ${field(frontmatter, 'draft') ?? 'false'}`,
    '---',
    '',
    bodyEn,
    '',
  ].join('\n');

  await writeFile(target, written, 'utf8');
  return { slug, skipped: false };
}

const files = (await readdir(BLOG_DIR, { withFileTypes: true }))
  .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
  .map((entry) => entry.name);

if (files.length === 0) {
  console.log('No Indonesian posts found in src/content/blog.');
  process.exit(0);
}

await mkdir(EN_DIR, { recursive: true });

for (const file of files) {
  try {
    const { slug, skipped } = await translatePost(file);
    console.log(`${skipped ? 'skip  ' : 'write '} src/content/blog/en/${slug}.md`);
  } catch (error) {
    console.error(`failed ${file}: ${error.message}`);
    process.exitCode = 1;
  }
}
