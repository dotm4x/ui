import { iconMetadata, iconMetadataByName } from '@dotm4x/ui/icon-metadata'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactElement } from 'react'

import { IconPage } from '#/components/documentation/icon-page.tsx'

interface Props {
  params: Promise<{ name: string }>
}

// Only the icons of the package exist; every other name is a 404.
export const dynamicParams = false

/** One static page per icon of the package. */
export function generateStaticParams(): { name: string }[] {
  return iconMetadata.map(({ name }) => ({ name }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params
  const metadata = iconMetadataByName[name]

  if (!metadata) {
    return {}
  }

  // Over a thousand pages of a line each would crowd out the rest: the gallery is the one to find.
  return {
    title: metadata.component,
    description: metadata.description,
    robots: { index: false, follow: true },
  }
}

export default async function Page({ params }: Props): Promise<ReactElement> {
  const { name } = await params
  const metadata = iconMetadataByName[name]

  if (!metadata) {
    notFound()
  }

  return <IconPage name={name} />
}
