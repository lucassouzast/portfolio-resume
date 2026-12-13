import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4196";

export default defineConfig({
  testDir: "tests",
  timeout: 35000,
  workers: 1,
  use: {
    baseURL,
    channel: process.env.PW_CHANNEL || undefined,
    locale: "pt-BR",
    reducedMotion: "reduce",
    serviceWorkers: "block",
  },
  webServer: {
    command: "npm run dev -- --host 127.0.0.1 --port 4196 --strictPort",
    url: baseURL,
    env: { VITE_API_BASE_URL: "http://127.0.0.1:3099" },
    reuseExistingServer: false,
  },
});
