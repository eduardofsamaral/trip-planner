import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'https://eduardofsamaral.github.io/trip-planner';

export default defineConfig({
  testDir: './specs',
  fullyParallel: true,
  reporter: [\n    ['list'],\n    ['html', { outputFolder: 'playwright-report', open: 'never' }],\n    ['json', { outputFile: 'test-results/results.json' }],\n  ],
  outputDir: 'test-results',
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    ...devices['Desktop Chrome'],
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 1000 } } },
    { name: 'tablet', use: { viewport: { width: 768, height: 1024 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 } } },
    { name: 'mobile-narrow', use: { viewport: { width: 320, height: 740 } } },
  ],
});
