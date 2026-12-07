// Turns what the site draws into text a model can read.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const kebab = (name) => name.replaceAll(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

/** The releases of the changelog, newest first, after the changes that are not released yet. */
export function readChanges(root) {
  const changelog = readFileSync(join(root, 'packages/frontier/CHANGELOG.md'), 'utf8')
  const notes = (block) =>
    block
      .split(/^- /m)
      .slice(1)
      .map((note) =>
        note
          .replace(/\n### [\s\S]*$/, '')
          .replace(/^[0-9a-f]{7,}: /, '')
          .trim(),
      )
  const released = changelog
    .split(/^## /m)
    .slice(1)
    .map((block) => ({ version: block.split('\n')[0].trim(), notes: notes(block) }))
  const folder = join(root, '.changeset')
  const pending = readdirSync(folder)
    .filter((file) => file.endsWith('.md') && file !== 'README.md')
    .sort()
    .map((file) =>
      readFileSync(join(folder, file), 'utf8')
        .replace(/^---\n[\s\S]*?\n---\n/, '')
        .trim(),
    )

  return pending.length > 0 ? [{ version: 'unreleased', notes: pending }, ...released] : released
}

/** The props of `<ApiProps of="Avatar.Image" />` as a Markdown table. */
export function propsTable(components, of) {
  const [head, ...parts] = of.split('.')
  const node = parts.reduce((found, part) => found?.parts?.[part], components?.[head])
  const cell = (text) =>
    String(text || '—')
      .replaceAll('|', '\\|')
      .replaceAll(/\s+/g, ' ')

  return [
    ...(node?.experimental ? ['**Experimental:** it may change in any release.', ''] : []),
    '| Prop | Type | Default | Description |',
    '| --- | --- | --- | --- |',
    ...(node?.props ?? []).map(
      (prop) =>
        `| \`${prop.name}\` | \`${cell(prop.written ?? prop.type)}\` | ${cell(
          prop.fallback ?? (prop.required ? 'Required' : ''),
        )} | ${cell(prop.description)} |`,
    ),
  ].join('\n')
}

/** The fields of `<ApiType name="CharacterCast" />` as a Markdown table. */
export function typeTable(types, name) {
  const cell = (text) =>
    String(text || '—')
      .replaceAll('|', '\\|')
      .replaceAll(/\s+/g, ' ')

  return [
    '| Field | Type | Description |',
    '| --- | --- | --- |',
    ...(types?.[name] ?? []).map(
      (field) => `| \`${field.name}\` | \`${cell(field.type)}\` | ${cell(field.description)} |`,
    ),
  ].join('\n')
}

export function renderPage(body, directory, changes, components, types) {
  return (
    body
      .replaceAll(/<Demo name="([^"]+)" \/>/g, (tag, name) => {
        const file = join(directory, 'demos', `${kebab(name)}.tsx`)

        return existsSync(file) ? `\`\`\`tsx\n${readFileSync(file, 'utf8').trim()}\n\`\`\`` : tag
      })
      .replaceAll(/<ApiProps of="([^"]+)" \/>/g, (_, of) => propsTable(components, of))
      .replaceAll(/<ApiType name="([^"]+)" \/>/g, (_, name) => typeTable(types, name))
      .replaceAll('<Changelog />', () =>
        changes
          .map(({ version, notes }) => `## ${version}\n\n${notes.map((n) => `- ${n}`).join('\n')}`)
          .join('\n\n'),
      )
      .replaceAll(/<PackageManagerTabs([\s\S]*?)\/>/g, (_, attributes) => {
        const commands = [...attributes.matchAll(/="([^"]+)"/g)].map(([, command]) => command)

        return `\`\`\`bash\n${commands.join('\n')}\n\`\`\``
      })
      .replaceAll(/<Action href="([^"]+)">([^<]*)<\/Action>/g, '[$2]($1)')
      // Tags that only draw: their text stays, and the empty ones go.
      .replaceAll(/^<\/?(?:ClientTabs|ClientTab|Callout)\b[^>\n]*>[ \t]*$/gm, '')
      .replaceAll(/^<[A-Z][A-Za-z]*\b[^>\n]*\/>[ \t]*$/gm, '')
      .replaceAll(/\n{3,}/g, '\n\n')
      .trim()
  )
}

/** The blocks of the home page, each as code that stands on its own. */
export function readBlocks(file) {
  const source = readFileSync(file, 'utf8')
  const library = /import \{([^}]+)\} from '@rayscale\/frontier'/.exec(source)?.[1] ?? ''
  const exported = library
    .split(',')
    .map((name) => name.trim())
    .filter(Boolean)
  const constants = [...source.matchAll(/^const (\w+) = [\s\S]*?^\]\n/gm)]

  return [
    ...source.matchAll(/<Block title="([^"]+)" description="([^"]+)">\n([\s\S]*?)\n\s*<\/Block>/g),
  ].map(([, title, description, inner]) => {
    const used = constants.filter(([, name]) => new RegExp(`\\b${name}\\b`).test(inner))
    const body = `${used.map(([text]) => text).join('')}${inner}`
    const names = ['Card', ...exported.filter((name) => name !== 'Card')].filter(
      (name) => name === 'Card' || new RegExp(`<${name}\\b`).test(body),
    )
    const indent = Math.min(
      ...inner
        .split('\n')
        .filter(Boolean)
        .map((line) => line.length - line.trimStart().length),
    )
    const children = inner
      .split('\n')
      .map((line) => `        ${line.slice(indent)}`)
      .join('\n')

    return {
      title,
      description,
      code: `import { ${names.join(', ')} } from '@rayscale/frontier'

${used.map(([text]) => `${text}\n`).join('')}export function Example() {
  return (
    <Card>
      <Card.Header>
        <Card.Title>${title}</Card.Title>
        <Card.Description>${description}</Card.Description>
      </Card.Header>
      <Card.Content>
${children}
      </Card.Content>
    </Card>
  )
}
`,
    }
  })
}
