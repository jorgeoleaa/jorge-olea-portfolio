// Audits dist/ with Lighthouse (mobile) and fails if any category is not above 90.
import { chromium } from '@playwright/test';
import lighthouse from 'lighthouse';
import { site } from '../src/config/site.ts';
import { serve } from './serve.ts';

const port = 4324;
const debuggingPort = 9333;
const paths = ['/', '/proyectos/', '/proyectos/clinica-marta-sampil/', '/sobre-mi/', '/contacto/'];

const server = await serve('dist', port);
const browser = await chromium.launch({
  channel: 'chrome',
  args: [`--remote-debugging-port=${debuggingPort}`],
});

try {
  for (const path of [...paths, '/en/']) {
    const result = await lighthouse(`http://localhost:${port}${path}`, {
      port: debuggingPort,
      logLevel: 'error',
      // The site is noindex on purpose until launch.
      skipAudits: site.indexable ? [] : ['is-crawlable'],
    });
    if (!result) throw new Error(`Lighthouse returned nothing for ${path}`);

    const { audits, categories, runtimeError } = result.lhr;
    if (runtimeError) throw new Error(`${path}: ${runtimeError.message}`);

    const scores = Object.values(categories).map(({ title, score }) => ({
      title,
      score: Math.round((score ?? 0) * 100),
    }));
    console.log(path, scores.map(({ title, score }) => `${title} ${score}`).join(' · '));

    for (const { auditRefs } of Object.values(categories)) {
      for (const { id, weight } of auditRefs) {
        const audit = audits[id];
        if (audit && weight > 0 && audit.score !== null && audit.score < 0.9) {
          console.log(`  - ${audit.title} ${audit.displayValue ?? ''}`);
        }
      }
    }
    if (scores.some(({ score }) => score <= 90)) process.exitCode = 1;
  }
} finally {
  await browser.close();
  server.close();
}
