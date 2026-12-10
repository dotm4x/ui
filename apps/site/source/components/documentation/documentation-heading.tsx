import { Heading } from '@dotm4x/ui'
import type { ComponentPropsWithoutRef, ReactElement } from 'react'

type HeadingLevel = 'h2' | 'h3' | 'h4'

const levels = { h2: 2, h3: 3, h4: 4 } as const

/** Creates a heading that links to its own section when it has an id. */
export function createHeading(Tag: HeadingLevel) {
  return function DocumentationHeading({
    children,
    id,
    ...props
  }: ComponentPropsWithoutRef<HeadingLevel>): ReactElement {
    return (
      <Heading {...props} className="documentation-heading" id={id} level={levels[Tag]}>
        {children}
        {id ? (
          <a
            className="documentation-heading__anchor"
            href={`#${id}`}
            aria-label="Link to this section"
          >
            #
          </a>
        ) : null}
      </Heading>
    )
  }
}
