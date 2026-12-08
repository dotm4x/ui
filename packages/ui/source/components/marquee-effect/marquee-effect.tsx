import { type CSSProperties, forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { MarqueeEffectProps } from './types.js'

import './marquee-effect.css'

export type { MarqueeEffectProps } from './types.js'

/** Content that scrolls by in an endless row. */
export const MarqueeEffect = forwardRef<HTMLDivElement, MarqueeEffectProps>(function MarqueeEffect(
  { duration = 20, reverse = false, pauseOnHover = true, children, className, style, ...props },
  ref,
) {
  return (
    <div
      {...props}
      ref={ref}
      className={classNames('m4x-marquee-effect', className)}
      data-pause={pauseOnHover ? '' : undefined}
      data-reverse={reverse ? '' : undefined}
      style={{ '--_time': `${String(duration)}s`, ...style } as CSSProperties}
    >
      <div className="m4x-marquee-effect__row">{children}</div>
      <div aria-hidden="true" className="m4x-marquee-effect__row" inert>
        {children}
      </div>
    </div>
  )
})
