import { defineConfig, devices } from "@playwright/test";

const port = 3100;

export default defineConfig({
  testDir: "tests/e2e",
  // One test moves the server's clock, so tests share nothing in parallel.
  workers: 1,
  timeout: 90_000,
  use: { baseURL: `http://localhost:${port}`, ...devices["Pixel 7"], timezoneId: "Europe/Zurich", locale: "en-GB" },
  webServer: {
    command: `npm run build && npm run start -- -p ${port}`,
    url: `http://localhost:${port}`,
    timeout: 180_000,
    env: { APP_ENV: "test", LLM_PROVIDER: "mock", MODERATION_PROVIDER: "mock", DATABASE_URL: "", WORKER_SECRET: "test-worker-secret-0000000" },
  },
});
