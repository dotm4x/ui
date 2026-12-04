'use client'

import { Button, CopyButton } from '@rayscale/frontier'
import type { ReactElement } from 'react'

import { sitePath } from '#/site-path.js'

const install = 'pnpm add @rayscale/frontier'

export function Hero(): ReactElement {
  return (
    <section className="hero" aria-labelledby="home-title">
      <h1 id="home-title">Change the look. Keep the manners.</h1>
      <p className="hero__lead">
        Themes decide how it looks, and the guidelines decide how it behaves. Components, icons, and
        an MCP server your assistant can read.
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
