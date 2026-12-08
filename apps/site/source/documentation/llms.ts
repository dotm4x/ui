import type { DocumentationPage } from './types.ts'

/** The index of the documentation as plain text, for coding assistants (llms.txt). */
export function llmsIndex(pages: readonly DocumentationPage[], siteUrl: string): string {
  const lines = pages.map(({ path, frontmatter }) => {
    const about = frontmatter.description ? `: ${frontmatter.description}` : ''

    return `- [${frontmatter.title}](${siteUrl}${path})${about}`
  })

  return `# dotm4x/ui

> Accessible React components and animated icons, published as \`@dotm4x/ui\`. Install it,
> import \`@dotm4x/ui/styles.css\` once, and import components from \`@dotm4x/ui\`.

## Pages

${lines.join('\n')}
`
}
