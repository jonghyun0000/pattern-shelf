import { defineConfig } from 'vite'

// Search needs every term at startup. Keep the catalogs cacheable separately from the React UI and live examples.
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('/src/domains/') || !id.endsWith('-terms.js')) return
          if (/\/(chart-atlas|story-atlas|ppt-tool|graphic)-terms\.js$/.test(id)) return 'presentation-catalog'
          if (id.endsWith('-lab-terms.js')) return 'practice-catalog'
          return 'core-catalog'
        }
      }
    }
  }
})
