import { defineConfig } from "@playwright/test";

const baseURL = process.env.AUDIT_URL || "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./tests/browser",
  use: {
    baseURL,
    screenshot: "only-on-failure",
    launchOptions: { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH },
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 } } },
  ],
  webServer: process.env.AUDIT_URL ? undefined : {
    command: "npm start -- --hostname 127.0.0.1 --port 3100",
    url: baseURL,
  },
});
