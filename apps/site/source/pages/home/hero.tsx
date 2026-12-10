import { Button, CopyButton, Heading, Inline, Paragraph } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import { sitePath } from '#/site-path.ts'

const install = 'pnpm add @dotm4x/ui'

export function Hero(): ReactElement {
  return (
    <section className="hero" aria-labelledby="home-title">
      <Heading level={1} id="home-title">
        A design system <br />
        you can make your own.
      </Heading>
      <Paragraph className="hero__lead">
        Components, motion, themes, and illustrations for every state.
      </Paragraph>
      <Inline gap={3} align="stretch" justify="center">
        <Button render={<a href={sitePath('/documentation/installation')} />}>Get started</Button>
        <Button render={<a href={sitePath('/documentation/components')} />} variant="outline">
          Browse components
        </Button>
      </Inline>
      <div className="hero__install">
        <code>{install}</code>
        <CopyButton label="Copy the install command" showLabel={false} value={install} />
      </div>
    </section>
  )
}
