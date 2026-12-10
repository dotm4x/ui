import { Badge, Heading, Inline, Paragraph } from '@dotm4x/ui'
import type { ReactElement, ReactNode } from 'react'

import { sourceUrl } from '#/documentation/source-url.ts'
import type { DocumentationPage } from '#/documentation/types.ts'

const statusVariants = { draft: 'warning', beta: 'info', stable: 'success' } as const

/** The title, status, and description at the top of a page. */
export function DocumentationPageHeader({
  page,
  actions,
}: {
  page: DocumentationPage
  actions?: ReactNode
}): ReactElement {
  const { title, description, status, tags } = page.frontmatter
  // A component page links to the folder its code lives in.
  const [root, group = '', name] = page.file.split('/')
  const component = root === 'components' ? name : undefined

  return (
    <header className="documentation-page-header">
      <Inline gap={3}>
        <Heading level={1}>{title}</Heading>
        {status ? <Badge variant={statusVariants[status]}>{status}</Badge> : null}
        {actions ? <div className="documentation-page-header__actions">{actions}</div> : null}
      </Inline>
      {description ? (
        <Paragraph className="documentation-page-header__description">{description}</Paragraph>
      ) : null}
      {tags || component ? (
        <ul className="documentation-page-header__tags" aria-label="Tags">
          {tags?.map((tag) => (
            <li key={tag}>
              <Badge size="small" variant="outline">
                {tag}
              </Badge>
            </li>
          ))}
          {component?.endsWith('.mdx') === false ? (
            <li className="documentation-page-header__source">
              <a href={sourceUrl(group, component)}>Source</a>
            </li>
          ) : null}
        </ul>
      ) : null}
    </header>
  )
}
