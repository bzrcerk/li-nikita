import { defineConfig, devices } from "@playwright/test";

// Unit tests run in Vitest (tests/unit); Playwright is for e2e against the static export (`npm run build` first).
export default defineConfig({
  testDir: "tests/e2e",
  use: { baseURL: "http://localhost:4173" },
  // serve.json mirrors Apache on InfinityFree: trailing slashes, 404.html for unknown URLs.
  webServer: {
    command: "serve out -l 4173 -c ../serve.json --no-port-switching",
    url: "http://localhost:4173/en/",
    reuseExistingServer: true,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
