// Rewrites the list the font picker offers: node scripts/google-fonts.mjs
import { writeFileSync } from 'node:fs'

const response = await fetch('https://api.fontsource.org/v1/fonts?type=google')

if (!response.ok) {
  throw new Error(`Fontsource answered ${String(response.status)}`)
}

const fonts = (await response.json())
  .filter(({ family, subsets }) => subsets.includes('latin') && /^[A-Za-z0-9 ]+$/.test(family))
  .map(({ family, category, variable }) => [family, category, variable ? 1 : 0])

writeFileSync(
  new URL('../source/components/theme-editor/google-fonts.json', import.meta.url),
  `${JSON.stringify(fonts)}\n`,
)
console.log(`${String(fonts.length)} fonts`)
