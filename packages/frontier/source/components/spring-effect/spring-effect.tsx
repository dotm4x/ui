import { motion, useMotionValue, useTransform } from 'motion/react'
import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'

import type { SpringEffectProps } from './types.js'

import './spring-effect.css'

export type { SpringEffectProps } from './types.js'

/** A zigzag from the middle to wherever the content was pulled. */
function coil(x: number, y: number): string {
  const length = Math.hypot(x, y) || 1
  const [nx, ny] = [-y / length, x / length]
  const points = Array.from({ length: 15 }, (_, index) => {
    const along = (index + 1) / 16
    const side = index % 2 ? -6 : 6

    return `L${String(x * along + nx * side)} ${String(y * along + ny * side)}`
  })

  return `M0 0${points.join('')}L${String(x)} ${String(y)}`
}

/** Content you can pull away, that springs back on its coil. */
export const SpringEffect = forwardRef<HTMLDivElement, SpringEffectProps>(function SpringEffect(
  { children, className, ...props },
  ref,
) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const path = useTransform(() => coil(x.get(), y.get()))
  const shown = useTransform(() => (Math.hypot(x.get(), y.get()) > 4 ? 1 : 0))

  return (
    <div {...props} ref={ref} className={classNames('frontier-spring-effect', className)}>
      <svg aria-hidden="true" className="frontier-spring-effect__coil">
        <motion.path d={path} style={{ opacity: shown }} />
      </svg>
      <motion.div
        className="frontier-spring-effect__content"
        drag
        dragSnapToOrigin
        dragTransition={{ bounceStiffness: 500, bounceDamping: 14 }}
        style={{ x, y }}
      >
        {children}
      </motion.div>
    </div>
  )
})
