import { defineConfig } from "@playwright/test";

// External report libraries are checked only on demand or by the weekly workflow.
export default defineConfig({
  testDir: ".",
  workers: 1,
  timeout: 120_000,
  use: {
    launchOptions: { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH },
  },
});
