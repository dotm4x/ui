// Builds the site to be served from rayscale.online/frontier by a Worker with static assets.
import { execFileSync } from 'node:child_process'
import { cpSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const site = fileURLToPath(new URL('..', import.meta.url))
const base = '/frontier'

const env = { ...process.env }
env.NEXT_PUBLIC_BASE_PATH = base
env.SITE_URL = `https://rayscale.online${base}`

execFileSync('pnpm', ['build'], { cwd: site, stdio: 'inherit', env })

// Assets are found by the whole path of the request, so the files sit under the same folder.
rmSync(`${site}.assets`, { force: true, recursive: true })
cpSync(`${site}out`, `${site}.assets${base}`, { recursive: true })
