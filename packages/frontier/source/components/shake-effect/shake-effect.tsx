import { animate, useReducedMotion } from 'motion/react'
import { forwardRef, useEffect, useRef } from 'react'

import { mergeRefs } from '../../icons/helpers/merge-refs.js'
import { classNames } from '../../internal/helpers/class-names.js'

import type { ShakeEffectProps } from './types.js'

import './shake-effect.css'

export type { ShakeEffectProps } from './types.js'

/** Content that shakes its head each time you ask it to. */
export const ShakeEffect = forwardRef<HTMLDivElement, ShakeEffectProps>(function ShakeEffect(
  { trigger, className, ...props },
  ref,
) {
  const node = useRef<HTMLDivElement>(null)
  const last = useRef(trigger)
  const still = useReducedMotion()

  useEffect(() => {
    // Not on arrival: only when what is asked changes.
    if (last.current === trigger) {
      return
    }

    last.current = trigger

    if (node.current && !still) {
      animate(node.current, { x: [0, -10, 9, -6, 4, 0] }, { duration: 0.45 })
    }
  }, [still, trigger])

  return (
    <div
      {...props}
      ref={mergeRefs(node, ref)}
      className={classNames('frontier-shake-effect', className)}
    />
  )
})
