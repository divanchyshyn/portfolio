import { defineConfig, devices } from '@playwright/test';

// Tests the production build, so run `npm run build` first.
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: 'http://localhost:4321', trace: 'retain-on-failure' },
  webServer: {
    command: 'npm run preview -- --port 4321',
    url: 'http://localhost:4321',
    reuseExistingServer: false,
  },
  projects: [
    { name: 'phone', use: devices['Pixel 7'] },
    { name: 'desktop', use: devices['Desktop Chrome'] },
  ],
});
