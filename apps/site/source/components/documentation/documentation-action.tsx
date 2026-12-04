'use client'

import { Button } from '@rayscale/frontier'
import Link from 'next/link'
import type { ReactElement, ReactNode } from 'react'

/** The main thing to do from a page, as a button that goes there. */
export function Action({ href, children }: { href: string; children: ReactNode }): ReactElement {
  return (
    // In its own block, so the button keeps the width of its label at the start of the text.
    <div>
      <Button asChild>
        <Link href={href}>{children}</Link>
      </Button>
    </div>
  )
}
