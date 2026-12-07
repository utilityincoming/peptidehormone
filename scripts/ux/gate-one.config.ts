import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./gate-one",
  outputDir: "../../test-results/gate-one",
  workers: 2,
  use: {
    baseURL: process.env.AUDIT_URL || "http://127.0.0.1:3100",
    viewport: { width: 320, height: 568 },
    reducedMotion: "reduce",
    launchOptions: { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH },
    screenshot: "only-on-failure",
  },
});
