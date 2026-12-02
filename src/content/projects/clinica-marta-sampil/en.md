---
title: Clínica Marta Sampil
summary: Website of an ophthalmology clinic in Monforte de Lemos, Spain, built for a real client and live.
role: Website development
highlights:
  - No first-party or analytics cookies. The Google map only loads if the visitor asks for it.
  - Text colours with WCAG AA contrast and accessibility rules in the linter.
  - Tests with Vitest and continuous integration with GitHub Actions.
---

## The problem

An ophthalmology clinic needs its patients to find information and request an appointment easily, while respecting their privacy.

## The solution

A static SPA built with React and TypeScript. Contact details, opening hours and the health registration are edited in a single file.

## Technical decisions

- **Privacy**: the font is served from the site's own domain, and there are no first-party or analytics cookies.
- **Consistent data**: a test checks that the structured data for search engines matches the site.
- **Performance**: secondary pages load only when needed, and images are in WebP.
