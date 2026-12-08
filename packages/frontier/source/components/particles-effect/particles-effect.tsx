import { type CSSProperties, forwardRef, useRef, useState } from 'react'

import { mergeRefs } from '../../icons/helpers/merge-refs.js'
import { classNames } from '../../internal/helpers/class-names.js'
import { useSeen } from '../../internal/helpers/use-seen.js'

import type { ParticlesEffectProps } from './types.js'

import './particles-effect.css'

export type { ParticlesEffectProps } from './types.js'

/** A burst of dots around the content as it appears, and when pressed. */
export const ParticlesEffect = forwardRef<HTMLDivElement, ParticlesEffectProps>(
  function ParticlesEffect(
    { colors, count = 14, radius = 56, children, className, onClick, ...props },
    ref,
  ) {
    const node = useRef<HTMLDivElement>(null)
    const seen = useSeen(node)
    const [run, setRun] = useState(0)
    const tints =
      colors ?? ['info', 'success', 'danger'].map((name) => `var(--frontier-color-${name})`)

    return (
      <div
        {...props}
        ref={mergeRefs(node, ref)}
        className={classNames('frontier-particles-effect', className)}
        onClick={(event) => {
          onClick?.(event)
          setRun((last) => last + 1)
        }}
      >
        {children}
        {seen && (
          // A new key throws them again.
          <span key={run} aria-hidden="true" className="frontier-particles-effect__burst">
            {Array.from({ length: count }, (_, index) => {
              const angle = (Math.PI * 2 * index) / count
              const far = radius * (index % 2 ? 1 : 0.7)

              return (
                <span
                  key={index}
                  style={
                    {
                      '--_x': `${String(Math.cos(angle) * far)}px`,
                      '--_y': `${String(Math.sin(angle) * far)}px`,
                      background: tints[index % tints.length],
                    } as CSSProperties
                  }
                />
              )
            })}
          </span>
        )}
      </div>
    )
  },
)
