import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite + Vitest config. The demo app is 100% front-end (mock data), so there is
// no dev proxy — everything resolves in-browser.
export default defineConfig({
  plugins: [react()],
  server: { port: 5200, open: false },
  preview: { port: 5200 },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
    css: true,
    // Playwright specs live in /e2e and must not be picked up by Vitest.
    exclude: ['e2e/**', 'node_modules/**', 'dist/**'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**/*.{js,jsx}'],
      exclude: ['src/main.jsx', 'src/**/*.test.{js,jsx}', 'src/mock/**/seed*.js']
    }
  }
});
