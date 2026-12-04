'use client'

import { Link } from '@rayscale/frontier'
import type { ComponentPropsWithoutRef, ReactElement } from 'react'

import { sitePath } from '#/site-path.js'

/** The links of a page, rendered with the link component. */
export function DocumentationLink({ href, ...props }: ComponentPropsWithoutRef<'a'>): ReactElement {
  return <Link {...props} href={href === undefined ? undefined : sitePath(href)} />
}
