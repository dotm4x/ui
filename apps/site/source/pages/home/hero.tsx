'use client'

import { Button, CopyButton } from '@rayscale/frontier'
import type { ReactElement } from 'react'

import { sitePath } from '#/site-path.ts'

const install = 'pnpm add @rayscale/frontier'

export function Hero(): ReactElement {
  return (
    <section className="hero" aria-labelledby="home-title">
      <h1 id="home-title">Change the look. Keep the behavior.</h1>
      <p className="hero__lead">
        Accessible components and icons with considered defaults. Start with a design that works,
        and make it your own.
      </p>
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
    </section>
  )
}
