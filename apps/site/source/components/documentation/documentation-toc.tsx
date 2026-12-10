import { TableOfContents } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import type { HeadingBranch } from '#/documentation/headings.ts'

/**
 * The sections of the current page, with the active one tracked as the page scrolls. A page with
 * none keeps the empty column, so it is laid out as every other.
 */
export function DocumentationToc({ headings }: { headings: HeadingBranch[] }): ReactElement {
  if (headings.length === 0) {
    return <div aria-hidden="true" className="documentation-toc" />
  }

  return (
    <TableOfContents className="documentation-toc" side="right">
      <TableOfContents.Header>On this page</TableOfContents.Header>
      <TableOfContents.List>
        {headings.map((heading) => (
          <TableOfContents.Item key={heading.id} href={`#${heading.id}`} label={heading.label}>
            {heading.children.length > 0 ? (
              <TableOfContents.List>
                {heading.children.map((child) => (
                  <TableOfContents.Item key={child.id} href={`#${child.id}`} label={child.label} />
                ))}
              </TableOfContents.List>
            ) : null}
          </TableOfContents.Item>
        ))}
      </TableOfContents.List>
    </TableOfContents>
  )
}
