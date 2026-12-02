import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localized = z.strictObject({ es: z.string().min(1), en: z.string().min(1) });

/** One folder per entry: shared data in YAML, plus es.md and en.md with the texts. */
const dataLoader = (folder: string, fileName: string) =>
  glob({
    base: `./src/content/${folder}`,
    pattern: `*/${fileName}`,
    generateId: ({ entry }) => entry.replace(`/${fileName}`, ''),
  });

const textLoader = (folder: string) =>
  glob({
    base: `./src/content/${folder}`,
    pattern: '*/{es,en}.md',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  });

const projects = defineCollection({
  loader: dataLoader('projects', 'project.yaml'),
  schema: ({ image }) => {
    const picture = z.strictObject({ src: image(), alt: localized });

    return z.strictObject({
      status: z.enum(['live', 'completed', 'in-progress']),
      type: z.enum(['personal', 'client', 'academic']),
      featured: z.boolean().default(false),
      order: z.number().int(),
      startDate: z.coerce.date().optional(),
      endDate: z.coerce.date().optional(),
      stack: z.array(z.string()).min(1),
      repos: z.array(z.strictObject({ label: localized, url: z.url() })).default([]),
      demoUrl: z.url().optional(),
      cover: picture.optional(),
      gallery: z.array(picture).default([]),
      draft: z.boolean().default(false),
    });
  },
});

const projectTexts = defineCollection({
  loader: textLoader('projects'),
  schema: z.strictObject({
    title: z.string().min(1),
    summary: z.string().min(1).max(160),
    role: z.string().min(1),
    highlights: z.array(z.string()).min(2).max(4),
  }),
});

const experience = defineCollection({
  loader: dataLoader('experience', 'entry.yaml'),
  schema: z.strictObject({
    company: z.string().min(1),
    location: localized,
    startDate: z.coerce.date(),
    /** Leave out for the current job. */
    endDate: z.coerce.date().optional(),
    stack: z.array(z.string()).min(1),
  }),
});

const experienceTexts = defineCollection({
  loader: textLoader('experience'),
  schema: z.strictObject({
    role: z.string().min(1),
    summary: z.string().min(1),
    highlights: z.array(z.string()).min(1).max(4),
  }),
});

const education = defineCollection({
  loader: file('src/content/education.yaml'),
  schema: z.strictObject({
    id: z.string(),
    title: localized,
    institution: z.string().min(1),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    note: localized.optional(),
  }),
});

const certificates = defineCollection({
  loader: file('src/content/certificates.yaml'),
  schema: z.strictObject({
    id: z.string(),
    title: localized,
    issuer: z.string().min(1),
    date: z.coerce.date().optional(),
    order: z.number().int(),
  }),
});

const languages = defineCollection({
  loader: file('src/content/languages.yaml'),
  schema: z.strictObject({
    id: z.string(),
    name: localized,
    level: localized,
    order: z.number().int(),
  }),
});

export const collections = {
  projects,
  projectTexts,
  experience,
  experienceTexts,
  education,
  certificates,
  languages,
};
