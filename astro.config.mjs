import { defineConfig } from 'astro/config'
import tailwind from '@astrojs/tailwind'

const PORT = 4321
// const stageDir = 'astro-sx/'
// const PROD = 'https://transcardwebhtml.agilepartners.eu/astro-sx/'
const PROD = `http://localhost:${PORT}/`

// https://astro.build/config
export default defineConfig({
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  devToolbar: {
    enabled: false,
  },
  compressHTML: false,
  site: PROD,
  // site: `http://localhost:${PORT}/`,
  scopedStyleStrategy: 'attribute',
  server: {
    port: PORT,
    host: true,
  },
  build: {
    inlineStylesheets: `never`,
    format: 'file',
    assets: 'assets',
    //assetsPrefix: stageDir,
    assetsPrefix: undefined, // change before upload to stage
  },

  vite: {
    build: {
      minify: false,
      cssCodeSplit: false,
      rollupOptions: {
        output: {
          entryFileNames: 'assets/scripts/bundle.js',
          assetFileNames: 'assets/[name][extname]',
        },
      },
    },
  },
})
