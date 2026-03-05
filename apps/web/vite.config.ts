import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path             from "path";

export default defineConfig({
  plugins: [react()],
   resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      "@repo/shared": path.resolve(__dirname, "../../packages/shared/src"),
      "@repo/ui":     path.resolve(__dirname, "../../packages/ui"),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',   
  },
})
