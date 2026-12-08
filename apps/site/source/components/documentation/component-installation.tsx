'use client'

import type { ReactElement } from 'react'

import type { Installation } from '#/documentation/component-pages.ts'

import { createHeading } from './documentation-heading.tsx'
import { PackageManagerTabs } from './package-manager-tabs.tsx'

const Heading = createHeading('h2')

export function ComponentInstallation({ note, commands }: Installation): ReactElement {
  return (
    <>
      <Heading id="installation">Installation</Heading>
      <p>
        {/* Backticks mark the code in a note, as in Markdown. */}
        {note.split('`').map((part, index) => (index % 2 ? <code key={part}>{part}</code> : part))}
      </p>
      <PackageManagerTabs {...commands} />
    </>
  )
}
