import { getCollection } from 'astro:content';
import type { Locale } from '../i18n/routes';

/** Pairs each entry with its text in one language. A missing translation fails the build. */
function withText<Entry extends { id: string }, Text extends { id: string }>(
  folder: string,
  entries: Entry[],
  texts: Text[],
  locale: Locale,
) {
  return entries.map((entry) => {
    const text = texts.find(({ id }) => id === `${entry.id}/${locale}`);
    if (!text) {
      throw new Error(`Missing translation: src/content/${folder}/${entry.id}/${locale}.md`);
    }
    return { entry, text };
  });
}

/** Projects in manual order. Drafts only appear during development. */
export async function getProjects(locale: Locale) {
  const projects = await getCollection(
    'projects',
    ({ data }) => import.meta.env.DEV || !data.draft,
  );
  const texts = await getCollection('projectTexts');

  return withText('projects', projects, texts, locale).sort(
    (a, b) => a.entry.data.order - b.entry.data.order,
  );
}

/** Jobs, most recent first. */
export async function getExperience(locale: Locale) {
  const jobs = await getCollection('experience');
  const texts = await getCollection('experienceTexts');

  return withText('experience', jobs, texts, locale).sort(
    (a, b) => b.entry.data.startDate.getTime() - a.entry.data.startDate.getTime(),
  );
}

export type Project = Awaited<ReturnType<typeof getProjects>>[number];
export type Job = Awaited<ReturnType<typeof getExperience>>[number];
