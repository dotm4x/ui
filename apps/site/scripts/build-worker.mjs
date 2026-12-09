// Builds the site to be served from ui.dotm4x.com by a Worker with static assets.
import { execFileSync } from 'node:child_process'
import { cpSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const site = fileURLToPath(new URL('..', import.meta.url))

const env = { ...process.env, SITE_URL: 'https://ui.dotm4x.com' }

execFileSync('pnpm', ['build'], { cwd: site, stdio: 'inherit', env })

rmSync(`${site}.assets`, { force: true, recursive: true })
cpSync(`${site}out`, `${site}.assets`, { recursive: true })

// These files carry a hash of their content in their name, so a browser never has to ask again.
writeFileSync(
  `${site}.assets/_headers`,
  '/_next/static/*\n  Cache-Control: public, max-age=31536000, immutable\n' +
    // The playground's frame is sandboxed, so its origin is none: without this its files do not load.
    '  Access-Control-Allow-Origin: *\n' +
    // The preview address is for looking at the site, not for search engines.
    'https://:worker.dotm4x.workers.dev/*\n  X-Robots-Tag: noindex\n',
)
