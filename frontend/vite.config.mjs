import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react({ jsxRuntime: 'classic' })],
  server: {
    host: process.env.HOST || 'localhost',
    port: Number(process.env.PORT || 3000),
  },
  build: {
    outDir: 'build',
  },
});
