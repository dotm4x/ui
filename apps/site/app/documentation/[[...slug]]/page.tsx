import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactElement } from 'react'

import { ComponentInstallation } from '#/components/documentation/component-installation.tsx'
import { DocumentationPageFrame } from '#/components/documentation/documentation-page-frame.tsx'
import { DocumentationPageHeader } from '#/components/documentation/documentation-page-header.tsx'
import { DocumentationPager } from '#/components/documentation/documentation-pager.tsx'
import { createMdxComponents } from '#/components/documentation/mdx-components.tsx'
import { PageActions } from '#/components/documentation/page-actions.tsx'
import { SimilarComponents } from '#/components/documentation/similar-components.tsx'
import { JsonLd } from '#/components/json-ld/index.ts'
import { compilePage } from '#/documentation/compile.ts'
import { installationOf, isComponentPage, similarPages } from '#/documentation/component-pages.ts'
import { markdownPath, pageMarkdown } from '#/documentation/markdown.ts'
import { getBreadcrumbs, getNeighbours } from '#/documentation/navigation.ts'
import { findPage, loadDocumentation } from '#/documentation/pages.ts'
import { siteUrl } from '#/documentation/site-url.ts'

interface Props {
  params: Promise<{ slug?: string[] }>
}

// Only the pages found in the content folder exist; every other path is a 404.
export const dynamicParams = false

/** One static page per document in the content folder. */
export async function generateStaticParams(): Promise<{ slug: string[] }[]> {
  const { pages } = await loadDocumentation()

  return pages.map((page) => ({ slug: page.path.split('/').slice(2) }))
}

async function resolvePage(params: Props['params']) {
  const { slug = [] } = await params
  const documentation = await loadDocumentation()
  const page = findPage(documentation.pages, ['/documentation', ...slug].join('/'))

  if (!page) {
    notFound()
  }

  return { documentation, page }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await resolvePage(params)

  // A guideline shares its name with the component it is about, so its title says which it is.
  const { title } = page.frontmatter

  return {
    title: page.file.endsWith('.md') ? `${title} guidelines` : title,
    description: page.frontmatter.description,
  }
}

export default async function Page({ params }: Props): Promise<ReactElement> {
  const { documentation, page } = await resolvePage(params)
  const Content = await compilePage(page)
  const path = markdownPath(page)
  const neighbours = getNeighbours(documentation.readingOrder, page.path)
  const actions = (
    <PageActions
      {...neighbours}
      markdown={await pageMarkdown(page)}
      path={path}
      url={`${siteUrl}${path}`}
    />
  )

  return (
    <DocumentationPageFrame
      header={<DocumentationPageHeader page={page} actions={actions} />}
      pager={<DocumentationPager {...neighbours} />}
    >
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: getBreadcrumbs(documentation.pages, page.path).map((crumb, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: crumb.label,
            item: `${siteUrl}${crumb.href}`,
          })),
        }}
      />
      {isComponentPage(page) ? <ComponentInstallation {...installationOf(page)} /> : null}
      <Content components={createMdxComponents(page, documentation.pages)} />
      {isComponentPage(page) ? (
        <SimilarComponents pages={similarPages(page, documentation.pages)} />
      ) : null}
    </DocumentationPageFrame>
  )
}
