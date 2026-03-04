import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path             from "path";

export default defineConfig({
  plugins: [react()],
   resolve: {
    alias: {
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
