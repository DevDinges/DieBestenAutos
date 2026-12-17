import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  globalTimeout: 120_000,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: process.env.PW_BASE_URL || 'http://127.0.0.1:4173',
    viewport: { width: 1440, height: 900 }
  },
  ...(process.env.PW_BASE_URL
    ? {}
    : {
        webServer: {
          command: 'node tests/e2e/static-server.mjs',
          url: 'http://127.0.0.1:4173/index.html',
          reuseExistingServer: false
        }
      })
});
