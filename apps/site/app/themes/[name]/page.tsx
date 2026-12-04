import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactElement } from 'react'

import { ThemeDetail } from '#/components/theme-detail/index.js'
import { catalog } from '#/components/theme-editor/options.js'
import { LandingLayout } from '#/layout/landing-layout.js'

interface TProps {
  params: Promise<{ name: string }>
}

export const dynamicParams = false

export function generateStaticParams(): { name: string }[] {
  return catalog.map(({ theme }) => ({ name: theme.name }))
}

export async function generateMetadata({ params }: TProps): Promise<Metadata> {
  const { name } = await params
  const item = catalog.find(({ theme }) => theme.name === name)

  return {
    title: `${name.charAt(0).toUpperCase()}${name.slice(1)} theme`,
    ...(item && { description: item.description }),
  }
}

export default async function Page({ params }: TProps): Promise<ReactElement> {
  const { name } = await params

  if (!catalog.some(({ theme }) => theme.name === name)) {
    notFound()
  }

  return (
    <LandingLayout>
      <main>
        <ThemeDetail name={name} />
      </main>
    </LandingLayout>
  )
}
