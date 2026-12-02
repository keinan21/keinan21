import type { CollectionEntry } from 'astro:content';
import { localizePath, type Lang } from '../i18n';

/** Posts live in `blog/<slug>.md` (Indonesian) and `blog/en/<slug>.md` (English). */
export const slugOf = (entry: CollectionEntry<'blog'>): string => entry.id.split('/').pop() ?? entry.id;

export const postPath = (entry: CollectionEntry<'blog'>, lang: Lang): string =>
  localizePath(`/blog/${slugOf(entry)}/`, lang);

export const isVisible = ({ data }: CollectionEntry<'blog'>): boolean =>
  import.meta.env.PROD ? !data.draft : true;
