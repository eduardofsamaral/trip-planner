import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://127.0.0.1:4321/trip-planner/preview/",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "python3 -m http.server 4321 --bind 127.0.0.1 --directory ../../_site",
    url: "http://127.0.0.1:4321/trip-planner/preview/egito/",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
