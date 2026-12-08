import { defineConfig } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { clientReviewCredentialPath } from './scripts/client-review-location.mjs';

const privateReview = process.env.CLIENT_REVIEW_MODE === 'true';
const baseURL =
  process.env.PLAYWRIGHT_BASE_URL ??
  (privateReview ? 'http://127.0.0.1:3300' : 'http://127.0.0.1:3000');
const port = new URL(baseURL).port || '3000';
const password = privateReview
  ? /^CLIENT_REVIEW_PASSWORD=([A-Za-z0-9_-]{32,})\r?$/m.exec(
      readFileSync(clientReviewCredentialPath, 'utf8'),
    )?.[1]
  : undefined;
if (privateReview && (!password || new URL(baseURL).origin !== 'http://127.0.0.1:3300')) {
  throw new Error('Start the local client review before running its authenticated tests.');
}
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    headless: true,
    trace: privateReview ? 'off' : 'retain-on-failure',
    screenshot: privateReview ? 'off' : 'only-on-failure',
    httpCredentials: password
      ? { username: 'medwell', password, origin: new URL(baseURL).origin }
      : undefined,
  },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
  webServer: privateReview
    ? undefined
    : {
        command: `npm run start -- --port ${port}`,
        url: new URL('/th', baseURL).href,
        reuseExistingServer: true,
        timeout: 60000,
      },
});
