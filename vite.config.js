import { defineConfig } from 'vite'

// Search needs every term at startup. Keep the catalogs cacheable separately from the React UI and live examples.
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/src/domains/world/') && !id.includes('/icons/')) return 'world-' + id.split('/').pop().split('.')[0]
          if (id.endsWith('/world-terms.js') || id.endsWith('/effects.js')) return 'world-catalog'
          if (id.includes('/src/domains/atlas/') || id.endsWith('/atlas-terms.js')) return 'reference-catalog'
          if (!id.includes('/src/domains/') || !id.endsWith('-terms.js')) return
          if (/\/(codebook|tablelab|commerce|pict|intelligence|office|musiclab|formula|stylelab|studio|specimen|palette|shortcut|artwork|shape|data-viz|notation|smart|deck-motion|lettering|playbook)-terms\.js$/.test(id)) return id.split('/').pop().replace('-terms.js', '-catalog')
          if (/\/(chart-atlas|story-atlas|ppt-tool|graphic)-terms\.js$/.test(id)) return 'presentation-catalog'
          if (id.endsWith('-lab-terms.js')) return 'practice-catalog'
          return 'core-catalog'
        }
      }
    }
  }
})
