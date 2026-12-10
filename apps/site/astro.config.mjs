import { fileURLToPath } from 'node:url'

import react from '@astrojs/react'
import { defineConfig } from 'astro/config'

const base = process.env.PUBLIC_BASE_PATH ?? ''

// Static files only: every page is rendered while the site is built.
export default defineConfig({
  srcDir: './app',
  outDir: './out',
  // Set to serve the site from a folder of a domain, such as `/ui`.
  base: base || '/',
  trailingSlash: 'never',
  // `page.html`, not `page/index.html`, which keeps the addresses the site already has.
  build: { format: 'file' },
  integrations: [react()],
  server: { port: 3000 },
  devToolbar: { enabled: false },
  vite: {
    resolve: {
      alias: [{ find: /^#\//, replacement: fileURLToPath(new URL('./source/', import.meta.url)) }],
    },
    define: {
      'process.env.SITE_URL': JSON.stringify(process.env.SITE_URL ?? 'https://ui.dotm4x.com'),
    },
    // The workspace packages import stylesheets and TypeScript, which Node cannot load by itself.
    ssr: { noExternal: ['@dotm4x/ui', '@dotm4x/ui-themes'] },
    server: { fs: { allow: [fileURLToPath(new URL('../..', import.meta.url))] } },
  },
})
