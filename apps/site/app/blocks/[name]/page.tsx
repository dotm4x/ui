import { readdirSync } from 'node:fs'
import { join } from 'node:path'

import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { BlockView } from '#/components/documentation/block-view.tsx'
import { contentDirectory } from '#/documentation/pages.ts'

interface Props {
  params: Promise<{ name: string }>
}

// Only the folders of the blocks section exist; every other name is a 404.
export const dynamicParams = false

export function generateStaticParams(): { name: string }[] {
  return readdirSync(join(contentDirectory, 'blocks'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name }) => ({ name }))
}

export const metadata: Metadata = { title: 'Block' }

export default async function Page({ params }: Props): Promise<ReactElement> {
  const { name } = await params

  return <BlockView name={name} />
}
