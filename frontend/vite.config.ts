import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [vue()],
  server: { port: 5173 },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.ts'
  },
});
