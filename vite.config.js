import { defineConfig } from 'vite'

const hasPath = (id, needle) => id.includes(needle)

export default defineConfig({
  base: '/page/pro', // 👈 à adapter selon ton hébergement (voir ci-dessous)
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (hasPath(id, 'node_modules/react-router')) return 'react-router'
          if (hasPath(id, 'node_modules/react-dom') || hasPath(id, 'node_modules/react/')) return 'react-vendor'
          if (hasPath(id, 'node_modules/gsap')) return 'gsap-vendor'
          if (hasPath(id, 'node_modules/ogl') || hasPath(id, 'node_modules/three')) return 'webgl-vendor'
          if (hasPath(id, 'node_modules/react-icons')) return 'icons-vendor'
          if (hasPath(id, '/src/components/DotGrid/')) return 'dotgrid'
          if (hasPath(id, '/src/components/MetaBalls/')) return 'metaballs'
          if (hasPath(id, '/src/components/FlowingMenu/')) return 'flowing-menu'
          if (hasPath(id, '/src/components/CardSwap/')) return 'card-swap'
          if (hasPath(id, '/src/components/DomeGallery/')) return 'dome-gallery'
        }
      }
    }
  }
})
