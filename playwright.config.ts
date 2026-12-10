// End-to-end tests (npm run test:e2e) against the built site in dist/, served by the local production server
// (server.ts with NODE_ENV=production: the same prerendered files, 404.html and trailing-slash redirect as production).
// Uses the locally installed Google Chrome (channel "chrome"), so no browser download is needed.
// Build first (npm run build, or npm test which builds, audits and then runs these tests).
import { defineConfig, devices } from '@playwright/test';

const PORT = process.env.E2E_PORT ?? '4174';
const baseURL = process.env.E2E_BASE_URL ?? `http://localhost:${PORT}`;

export default defineConfig({
  testDir: 'e2e',
  timeout: 45_000,
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  reporter: [['list'], ['json', { outputFile: 'seo-reports/e2e-results.json' }]],
  use: { baseURL, channel: 'chrome', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: 'chrome' }, grepInvert: /@mobile/ },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: 'chrome' }, grep: /@mobile/ },
  ],
  webServer: process.env.E2E_BASE_URL ? undefined : {
    command: 'npx tsx server.ts',
    env: { NODE_ENV: 'production', PORT },
    url: `${baseURL}/robots.txt`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
