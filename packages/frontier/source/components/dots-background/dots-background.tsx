import { type CSSProperties, forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { Backdrop } from '../../internal/primitives/backdrop/backdrop.js'

import type { DotsBackgroundProps } from './types.js'

import './dots-background.css'

export type { DotsBackgroundProps } from './types.js'

/** A grid of dots that lights up around the pointer. */
export const DotsBackground = forwardRef<HTMLDivElement, DotsBackgroundProps>(
  function DotsBackground({ className, colors, interactive = true, style, ...props }, ref) {
    return (
      <Backdrop
        {...props}
        ref={ref}
        className={classNames('frontier-dots-background', className)}
        style={{ '--_rest': colors?.[0], '--_lit': colors?.[1], ...style } as CSSProperties}
        layer={interactive && <span className="frontier-dots-background__lit" />}
      />
    )
  },
)
