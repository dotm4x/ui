// Notes the day of the version `changeset version` has just written, for the changelog page.
import { readFileSync, writeFileSync } from 'node:fs'

const file = 'packages/frontier/release-dates.json'
const { version } = JSON.parse(readFileSync('packages/frontier/package.json', 'utf8'))
const dates = JSON.parse(readFileSync(file, 'utf8'))

writeFileSync(
  file,
  `${JSON.stringify({ [version]: new Date().toISOString().slice(0, 10), ...dates }, null, 2)}\n`,
)
