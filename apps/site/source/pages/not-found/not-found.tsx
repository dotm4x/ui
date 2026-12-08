'use client'

import { Button, Illustration, NotFoundDrawing } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import { sitePath } from '#/site-path.ts'

import './not-found.css'

/** Shown when no route or page matches the current path. */
export function NotFound(): ReactElement {
  return (
    <main className="not-found">
      <Illustration>
        <Illustration.Media>
          <NotFoundDrawing />
        </Illustration.Media>
        <Illustration.Title as="h1" className="not-found__title">
          Page not found
        </Illustration.Title>
        <Illustration.Description>
          The page you are looking for does not exist.
        </Illustration.Description>
        <Illustration.Actions>
          <Button asChild>
            <a href={sitePath('/documentation')}>Go to the documentation</a>
          </Button>
        </Illustration.Actions>
      </Illustration>
    </main>
  )
}
