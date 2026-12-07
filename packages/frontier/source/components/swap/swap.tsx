import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'motion/react'
import { forwardRef, type ReactElement, type ReactNode, type Ref } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import {
  swapAway,
  swapBlur,
  swapShown,
  swapTransition,
  swapTravel,
} from '../../internal/helpers/swap-motion.js'
import { AutoSize } from '../../internal/primitives/auto-size/auto-size.js'

import type { SwapProps } from './types.js'

import './swap.css'

export type { SwapProps } from './types.js'

interface PanelProps {
  sign: number
  axis: 'x' | 'y'
  blur: number
  reduceMotion: boolean
  children: ReactNode
  ref?: Ref<HTMLDivElement>
}

function Panel({ ref, sign, axis, blur, reduceMotion, children }: PanelProps): ReactElement {
  const present = useIsPresent()
  const travel = reduceMotion ? 0 : swapTravel

  return (
    <motion.div
      ref={ref}
      className="frontier-swap__panel"
      // What is leaving can no longer be reached or read.
      inert={!present}
      custom={sign}
      variants={{
        enter: (step: number) => swapAway(step * travel, blur, axis),
        center: swapShown,
        exit: (step: number) => swapAway(step * -travel, blur, axis),
      }}
      initial="enter"
      animate="center"
      exit="exit"
      transition={reduceMotion ? { duration: 0 } : swapTransition}
    >
      {children}
    </motion.div>
  )
}

const signs = { forward: 1, back: -1, none: 0 }

/**
 * Replaces one piece of content with another: the old one leaves as the new one arrives, and the box
 * follows their size. For steps, views or values that take turns in the same place.
 */
export const Swap = forwardRef<HTMLDivElement, SwapProps>(function Swap(
  {
    value,
    children,
    direction = 'none',
    orientation = 'horizontal',
    blur = true,
    className,
    ...props
  },
  ref,
) {
  const reduceMotion = useReducedMotion() ?? false
  const sign = signs[direction]

  return (
    <div {...props} ref={ref} className={classNames('frontier-swap', className)}>
      <AutoSize>
        <div className="frontier-swap__stage">
          <AnimatePresence initial={false} mode="popLayout" custom={sign}>
            <Panel
              key={value}
              sign={sign}
              axis={orientation === 'vertical' ? 'y' : 'x'}
              blur={blur && !reduceMotion ? swapBlur : 0}
              reduceMotion={reduceMotion}
            >
              {children}
            </Panel>
          </AnimatePresence>
        </div>
      </AutoSize>
    </div>
  )
})
