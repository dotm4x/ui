import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

import type { ReactElement } from 'react'

import { createHeading } from '#/components/documentation/documentation-heading.js'
import { contentDirectory } from '#/documentation/pages.js'
import type { TDocumentationPage } from '#/documentation/types.js'

import { ComponentPreview } from './component-preview.js'

import './component-gallery.css'

const GroupHeading = createHeading('h2')

/** The demo that stands for a component: the default one, or else the first it has. */
function previewOf(directory: string): string | undefined {
  const demos = join(contentDirectory, directory, 'demos')

  if (!existsSync(demos)) {
    return undefined
  }

  const files = readdirSync(demos).filter((file) => file.endsWith('.tsx'))

  return files.includes('default.tsx') ? 'default.tsx' : files.sort()[0]
}

/** Every component with a live miniature of itself, under the group it belongs to. */
export function ComponentGallery({
  pages,
}: {
  pages: readonly TDocumentationPage[]
}): ReactElement {
  const groups = pages
    .filter((page) => page.file.startsWith('components/') && page.file.split('/').length === 3)
    .sort((a, b) => (a.frontmatter.order ?? 999) - (b.frontmatter.order ?? 999))

  return (
    <>
      {groups.map((group) => {
        const place = `${group.file.split('/').slice(0, 2).join('/')}/`
        const components = pages
          .filter((page) => page.file.startsWith(place) && page.file.split('/').length === 4)
          .sort((a, b) => a.frontmatter.title.localeCompare(b.frontmatter.title))
        const id = group.file.split('/')[1]

        return (
          <section key={group.path} aria-labelledby={id}>
            <GroupHeading id={id}>{group.frontmatter.title}</GroupHeading>
            <ul className="component-gallery">
              {components.map((page) => {
                const directory = page.file.split('/').slice(0, -1).join('/')
                const file = previewOf(directory)

                return (
                  <li key={page.path} className="component-gallery__item">
                    <ComponentPreview
                      directory={file === undefined ? undefined : directory}
                      file={file}
                    />
                    {/* The name is the link, and it covers the whole card. */}
                    <a className="component-gallery__link" href={page.path}>
                      {page.frontmatter.title}
                    </a>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </>
  )
}
