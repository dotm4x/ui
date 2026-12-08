import type { ReactElement } from 'react'

/** Facts about the page for search engines, in the schema.org vocabulary. */
export function JsonLd({ data }: { data: object }): ReactElement {
  return (
    <script
      type="application/ld+json"
      // `<` is escaped so that no value can close the script.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll('<', '\\u003c') }}
    />
  )
}
