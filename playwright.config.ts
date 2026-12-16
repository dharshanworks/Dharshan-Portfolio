import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3140";
export default defineConfig({
  testDir: "e2e",
  timeout: 60000,
  expect: { timeout: 10000 },
  workers: 2,
  reporter: "list",
  use: {
    baseURL,
    channel: process.platform === "win32" ? "chrome" : undefined,
    launchOptions: { args: ["--enable-unsafe-swiftshader"] },
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3140",
    url: baseURL,
    timeout: 90000,
  },
});
