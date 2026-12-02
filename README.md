# jorge-olea-portfolio

Personal website of Jorge Olea. Static site built with Astro and TypeScript, in Spanish (`/`) and English (`/en/`).

## Requirements

Node.js 24 (see `.nvmrc`). Astro needs at least 22.23.4.

## Scripts

| Command              | Description                                                                   |
| -------------------- | ----------------------------------------------------------------------------- |
| `npm run dev`        | Development server at `http://localhost:4321`                                 |
| `npm run build`      | Production build into `dist/`                                                 |
| `npm run preview`    | Serves `dist/` locally                                                        |
| `npm run check`      | Types, lint (with accessibility rules), format, test                          |
| `npm run format`     | Formats the code with Prettier                                                |
| `npm run test:e2e`   | Browser tests: accessibility (axe), CSP, journeys. Builds into `dist-e2e/`    |
| `npm run lighthouse` | Audits `dist/` on mobile and fails if a category is not above 90. Build first |
| `npm run og`         | Regenerates the default social images in `public/og/`                         |

The last three use the installed Google Chrome.

CI runs the checks, browser tests, build and Lighthouse on every pull request and on `main`.

## Design system

Colour tokens live in `src/styles/global.css`, each with its light and dark value. Base components are in `src/components/ui/`. During development, `/styleguide/components/` shows them together. That page is not part of the production build.

## Pages

Each file in `src/pages/` only picks a language and renders a component from `src/components/pages/`. Equivalent URLs are defined once in `src/i18n/routes.ts` and interface texts in `src/i18n/ui.ts`.

## Content

Content lives in `src/content/` and is validated at build time by `src/content.config.ts`. Invalid data or a missing translation fails the build.

To add a project, create `src/content/projects/<slug>/` with:

- `project.yaml`: status, type, order, stack, links and optional images. Use an existing project as a template.
- `es.md` and `en.md`: title, summary (160 characters at most), role, 2 to 4 highlights and the case study.

No component needs to change. `featured: true` shows the project on the home page and `draft: true` keeps it out of production.

Jobs follow the same pattern in `src/content/experience/<slug>/`. Education, certificates and languages are single YAML files.

## SEO and headers

- `src/layouts/BaseLayout.astro` writes canonical, `hreflang` and Open Graph tags. `/sitemap.xml` and `/robots.txt` are generated from the routes and projects.
- Projects with a cover use it as their social image. The rest use `public/og/<locale>.png`: run `npm run og` after changing the headline.
- `src/integrations/headers.ts` writes `dist/_headers` with the security policy (CSP) and the cache rules. Inline scripts and styles are allowed by hash, recalculated on each build. `style="..."` attributes are blocked: use classes.
- `node scripts/serve.ts` serves `dist/` with those headers. `npm run preview` does not apply them.

## Contact form

The form does not send messages yet. `PUBLIC_CONTACT_MODE` controls it:

| Value  | Behaviour                                      | Default in  |
| ------ | ---------------------------------------------- | ----------- |
| `off`  | No form, only links                            | Builds      |
| `mock` | Full form with a simulated response and notice | Development |

In `mock` mode, emails starting with `error@` or `limit@` show the failure states.

To send messages for real:

1. Add an adapter in `src/lib/contact/adapters/` that implements `SubmitContact` and posts JSON to `/api/contact`.
2. Add an `api` mode in `src/lib/contact/submit.ts` and use the adapter in `ContactForm.astro`.
3. Create `functions/api/contact.ts` (Cloudflare Pages Functions), reusing `validateContact` and discarding messages that fill in `website`.
4. Replace the demo notice and success texts in `src/i18n/ui.ts`, and publish a privacy page.

## Deployment on Cloudflare Pages

The project is connected through the GitHub integration, not direct upload.

| Setting           | Value           |
| ----------------- | --------------- |
| Production branch | `main`          |
| Build command     | `npm run build` |
| Output directory  | `dist`          |
| Node version      | From `.nvmrc`   |

Set `PUBLIC_SITE_URL` in the production environment to the final URL, without trailing slash. It is used for canonical and `hreflang` links. Previews fall back to `CF_PAGES_URL`.

The site is marked `noindex` until `indexable` is set to `true` in `src/config/site.ts`.
