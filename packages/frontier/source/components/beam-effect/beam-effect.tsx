import { type CSSProperties, forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { BeamEffectProps } from './types.js'

import './beam-effect.css'

export type { BeamEffectProps } from './types.js'

/** A light that travels around the edge of the content. */
export const BeamEffect = forwardRef<HTMLDivElement, BeamEffectProps>(function BeamEffect(
  { color, duration = 4, children, className, style, ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      className={classNames('frontier-beam-effect', className)}
      style={{ '--_beam': color, '--_time': `${String(duration)}s`, ...style } as CSSProperties}
    >
      <div className="frontier-beam-effect__content">{children}</div>
    </div>
  )
})
