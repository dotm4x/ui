import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { TextShimmerProps } from './types.js'

import './text-shimmer.css'

export type { TextShimmerProps } from './types.js'

/** Text with a light that runs across it, for something still going on. */
export const TextShimmer = forwardRef<HTMLSpanElement, TextShimmerProps>(function TextShimmer(
  { className, ...props },
  ref,
) {
  return <span {...props} ref={ref} className={classNames('frontier-text-shimmer', className)} />
})
