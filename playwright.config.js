// @ts-check
const fs = require('fs');
const { defineConfig, devices } = require('@playwright/test');

// Some sandboxes (e.g. Claude Code on the web) ship a prebuilt Chromium whose
// build number does not match this Playwright release. Point at it when it is
// there; otherwise fall back to the browsers `npx playwright install` fetches.
const prebuiltChromium = process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium';
const launchOptions = fs.existsSync(prebuiltChromium)
  ? { executablePath: prebuiltChromium }
  : {};
module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:5173',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], launchOptions },
    },
  ],
  // The visualizer is a static site, so a plain file server is enough.
  webServer: {
    command: 'npx http-server . -p 5173 -c-1 --silent',
    url: 'http://127.0.0.1:5173',
    reuseExistingServer: !process.env.CI,
  },
});
