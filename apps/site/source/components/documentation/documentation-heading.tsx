import type { ComponentPropsWithoutRef, ReactElement } from 'react'

type HeadingLevel = 'h2' | 'h3' | 'h4'

/** Creates a heading that links to its own section when it has an id. */
export function createHeading(Tag: HeadingLevel) {
  return function DocumentationHeading({
    children,
    id,
    ...props
  }: ComponentPropsWithoutRef<HeadingLevel>): ReactElement {
    return (
      <Tag {...props} id={id} className="documentation-heading">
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
      </Tag>
    )
  }
}
