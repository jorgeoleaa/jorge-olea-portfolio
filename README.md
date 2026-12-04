# jorge-olea-portfolio

Personal website of Jorge Olea. Static site built with Astro and TypeScript, in English (`/`) and Spanish (`/es/`). It is always light: there is no dark theme.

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

Colour tokens live in `src/styles/global.css`. Their dark values are only used inside sections marked `scheme-dark`, such as the work band. Base components are in `src/components/ui/`. During development, `/styleguide/components/` shows them together. That page is not part of the production build.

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

`PUBLIC_CONTACT_MODE` controls it:

| Value  | Behaviour                                      | Default in  |
| ------ | ---------------------------------------------- | ----------- |
| `off`  | No form, only links                            | Builds      |
| `mock` | Full form with a simulated response and notice | Development |
| `api`  | Sends to `portfolio-contact-api`               |             |

In `mock` mode, emails starting with `error@` or `limit@` show the failure states.

The `api` mode needs two more variables. Without them, the build fails:

| Variable                    | Description                                                          |
| --------------------------- | -------------------------------------------------------------------- |
| `PUBLIC_CONTACT_API_URL`    | Origin of the API, without path or trailing slash                    |
| `PUBLIC_TURNSTILE_SITE_KEY` | Site key of the Turnstile widget. The API has the secret of the pair |

The build adds the API and Turnstile to the security policy. The browser calls them only when the visitor starts to use the form, which also wakes up the API if its host was asleep.

The field rules are the same in both projects. `tests/contact-cases.json` is an exact copy of the file in the API and checks them.

To try everything locally, start the API with its `dev` profile, copy `.env.example` to `.env`, set `PUBLIC_CONTACT_MODE=api` and run `npm run dev`. The email appears in the log of the API.

## Deployment on Cloudflare Pages

The project is connected through the GitHub integration, not direct upload.

| Setting           | Value           |
| ----------------- | --------------- |
| Production branch | `main`          |
| Build command     | `npm run build` |
| Output directory  | `dist`          |
| Node version      | From `.nvmrc`   |

Set `PUBLIC_SITE_URL` in the production environment to the final URL, without trailing slash. It is used for canonical and `hreflang` links. Previews fall back to `CF_PAGES_URL`.

To open the contact form, set `PUBLIC_CONTACT_MODE=api` and its two variables in the production environment. In the API, `ALLOWED_ORIGINS` must be the origin of this site and `TURNSTILE_HOSTNAMES` its hostname. Keep the privacy page true: review `src/content/privacy/` when a provider or a period changes, and its date in `src/i18n/ui.ts`.

The site is marked `noindex` until `indexable` is set to `true` in `src/config/site.ts`.
