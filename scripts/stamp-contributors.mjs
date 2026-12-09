// Writes who has contributed to the repository, for the credits page. It keeps the file it has when
// GitHub cannot be reached, so a release never waits on the network.
import { readFileSync, writeFileSync } from 'node:fs'

const file = 'apps/site/documentation/contributors.json'
const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN
const repository = 'dotm4x/ui'

/** The people among what GitHub lists, most active first. Bots are not people. */
export function peopleFrom(list) {
  return list
    .filter((entry) => entry.type === 'User')
    .map(({ login, avatar_url: avatar, html_url: url, contributions }) => ({
      login,
      avatar,
      url,
      contributions,
    }))
    .sort((a, b) => b.contributions - a.contributions || a.login.localeCompare(b.login))
}

async function stamp() {
  const response = await fetch(
    `https://api.github.com/repos/${repository}/contributors?per_page=100`,
    {
      headers: {
        accept: 'application/vnd.github+json',
        ...(token && { authorization: `Bearer ${token}` }),
      },
    },
  )

  if (!response.ok) {
    throw new Error(`GitHub answered ${String(response.status)}`)
  }

  writeFileSync(file, `${JSON.stringify(peopleFrom(await response.json()), null, 2)}\n`)
}

// Only when run as a script: the test reads `peopleFrom` without asking GitHub.
if (process.argv[1]?.endsWith('stamp-contributors.mjs')) {
  stamp().catch((error) => {
    let kept = 0

    try {
      kept = JSON.parse(readFileSync(file, 'utf8')).length
    } catch {
      // There is nothing kept yet.
    }

    console.warn(`Contributors not updated (${String(error)}); ${String(kept)} kept.`)
  })
}
