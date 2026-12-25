import { defineConfig, devices } from '@playwright/test';

const PORT = 4173;
const CI = Boolean(process.env.CI);
const GLOBE_TESTS = ['hero.spec.ts', 'itinerary.spec.ts'];
// CI has no GPU, so 3D is rendered in software everywhere to get the same results.
const SOFTWARE_WEBGL = { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] };

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: CI,
  // Tour photos come from the network, so one slow response must not fail the build.
  retries: CI ? 1 : 0,
  reporter: CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  // Generous limits for slow machines; passing tests do not wait for them.
  timeout: 60_000,
  expect: { timeout: 20_000 },
  use: {
    ...devices['Desktop Chrome'],
    viewport: { width: 1440, height: 900 },
    baseURL: `http://localhost:${PORT}`,
    trace: 'on-first-retry',
    // Keeps the globe still. Tests about its movement turn this off.
    contextOptions: { reducedMotion: 'reduce' },
  },
  projects: [
    {
      // Without WebGL the app falls back to photos and lists: faster, and worth testing.
      name: 'desktop',
      testIgnore: [...GLOBE_TESTS, 'mobile.spec.ts'],
      use: { launchOptions: { args: ['--disable-3d-apis'] } },
    },
    {
      name: 'globe',
      testMatch: GLOBE_TESTS,
      // Animating in software is heavy: several at once can starve a slow machine.
      workers: 1,
      // The smallest desktop layout, to draw fewer pixels.
      use: { viewport: { width: 1024, height: 640 }, launchOptions: SOFTWARE_WEBGL },
    },
    {
      name: 'mobile',
      testMatch: 'mobile.spec.ts',
      use: {
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        launchOptions: SOFTWARE_WEBGL,
      },
    },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    timeout: 120_000,
  },
});
