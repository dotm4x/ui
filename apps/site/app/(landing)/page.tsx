import type { Metadata } from 'next'
import type { ReactElement } from 'react'

import { JsonLd } from '#/components/json-ld/index.ts'
import { siteUrl } from '#/documentation/site-url.ts'
import { Home } from '#/pages/home/index.ts'

export const metadata: Metadata = {
  title: { absolute: 'dotm4x/ui: A design system you can make your own.' },
}

export default function Page(): ReactElement {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareSourceCode',
          name: 'dotm4x/ui',
          description: 'Components, motion, themes, and illustrations for every state.',
          url: siteUrl,
          codeRepository: 'https://github.com/dotm4x/ui',
          programmingLanguage: 'TypeScript',
          license: 'https://opensource.org/license/mit',
        }}
      />
      <Home />
    </>
  )
}
