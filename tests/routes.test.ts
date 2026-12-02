import { describe, expect, it } from 'vitest';
import { localeNames, locales, projectPaths, routes } from '../src/i18n/routes';

describe('routes', () => {
  it('prefixes English paths only and ends every path with a slash', () => {
    for (const paths of Object.values(routes)) {
      expect(paths.en).toMatch(/^\/en\/(.*\/)?$/);
      expect(paths.es).toMatch(/^\/(.*\/)?$/);
      expect(paths.es.startsWith('/en/')).toBe(false);
    }
  });

  it('builds project paths under the project list of each language', () => {
    expect(projectPaths('demo')).toEqual({ es: '/proyectos/demo/', en: '/en/projects/demo/' });
  });

  it('offers every language with a distinct name', () => {
    const names = locales.map((locale) => localeNames[locale]);
    expect(names.every(Boolean)).toBe(true);
    expect(new Set(names).size).toBe(locales.length);
  });
});
