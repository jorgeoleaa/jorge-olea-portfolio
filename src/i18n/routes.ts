/** English is the default language and has no prefix. */
export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];

/** The same page in every language. */
export type Paths = Record<Locale, string>;

/** Each language written in its own language, as shown in the selector. */
export const localeNames: Record<Locale, string> = { en: 'English', es: 'Español' };

/** Main pages, in menu order. */
export const routes = {
  home: { en: '/', es: '/es/' },
  projects: { en: '/projects/', es: '/es/proyectos/' },
  about: { en: '/about/', es: '/es/sobre-mi/' },
  contact: { en: '/contact/', es: '/es/contacto/' },
} as const satisfies Record<string, Paths>;

export type RouteKey = keyof typeof routes;

/** Linked from the footer and the contact form, not from the menu. */
export const privacyPaths: Paths = { en: '/privacy/', es: '/es/privacidad/' };

export function projectPaths(slug: string): Paths {
  return { en: `${routes.projects.en}${slug}/`, es: `${routes.projects.es}${slug}/` };
}
