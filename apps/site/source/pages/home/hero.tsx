'use client'

import { Button, CopyButton } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import { sitePath } from '#/site-path.ts'

const install = 'pnpm add @dotm4x/ui'

export function Hero(): ReactElement {
  return (
    <section className="hero" aria-labelledby="home-title">
      <h1 id="home-title">
        A design system <br />
        you can make your own.
      </h1>
      <p className="hero__lead">Components, motion, themes, and illustrations for every state.</p>
      <div className="hero__actions">
        <Button asChild>
          <a href={sitePath('/documentation/installation')}>Get started</a>
        </Button>
        <Button asChild variant="outline">
          <a href={sitePath('/documentation/components')}>Browse components</a>
        </Button>
      </div>
      <div className="hero__install">
        <code>{install}</code>
        <CopyButton label="Copy the install command" showLabel={false} value={install} />
      </div>
      <p className="hero__note">Not on npm yet. The first version is on its way.</p>
    </section>
  )
}
