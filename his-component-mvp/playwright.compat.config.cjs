const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testMatch: 'browser-compat.spec.cjs',
  use: { baseURL: 'http://127.0.0.1:4173', browserName: 'chromium' },
  webServer: { command: 'npx vite --host 127.0.0.1 --port 4173 --strictPort', url: 'http://127.0.0.1:4173/browser-compat.html', timeout: 30000, reuseExistingServer: false },
});
