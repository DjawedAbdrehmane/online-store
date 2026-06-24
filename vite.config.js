import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Suppress deprecation warnings for Dart Sass 3.0 global builtins
        silenceDeprecations: ['global-builtin', 'color-functions', 'import'],
      },
    },
  },
})
