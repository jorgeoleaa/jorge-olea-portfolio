export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

/** The same page in every language. */
export type Paths = Record<Locale, string>;

/** Each language written in its own language, as shown in the selector. */
export const localeNames: Record<Locale, string> = { es: 'Español', en: 'English' };

/** Main pages, in menu order. */
export const routes = {
  home: { es: '/', en: '/en/' },
  projects: { es: '/proyectos/', en: '/en/projects/' },
  about: { es: '/sobre-mi/', en: '/en/about/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
} as const satisfies Record<string, Paths>;

export type RouteKey = keyof typeof routes;

/** Linked from the footer and the contact form, not from the menu. */
export const privacyPaths: Paths = { es: '/privacidad/', en: '/en/privacy/' };

export function projectPaths(slug: string): Paths {
  return { es: `${routes.projects.es}${slug}/`, en: `${routes.projects.en}${slug}/` };
}
