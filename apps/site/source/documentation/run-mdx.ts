import { runSync } from '@mdx-js/mdx'
import type { MDXComponents } from 'mdx/types'
import type { ComponentType } from 'react'
import * as runtime from 'react/jsx-runtime'

export type MdxContent = ComponentType<{ components?: MDXComponents }>

/** Turns compiled MDX into its component, on the server and in the browser alike. */
export function runMdx(code: string): MdxContent {
  return runSync(code, { ...runtime }).default
}
