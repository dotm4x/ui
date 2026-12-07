import type { TDocumentationPage } from './types.js'

/** The index of the documentation as plain text, for coding assistants (llms.txt). */
export function llmsIndex(pages: readonly TDocumentationPage[], siteUrl: string): string {
  const lines = pages.map(({ path, frontmatter }) => {
    const about = frontmatter.description ? `: ${frontmatter.description}` : ''

    return `- [${frontmatter.title}](${new URL(path, siteUrl).href})${about}`
  })

  return `# Frontier

> Accessible React components and animated icons, published as \`@rayscale/frontier\`. Install it,
> import \`@rayscale/frontier/styles.css\` once, and import components from \`@rayscale/frontier\`.

## Pages

${lines.join('\n')}
`
}
