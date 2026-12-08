import type { ReactElement } from 'react'

import { Blueprint } from '../blueprint.js'
import { useTimeline } from '../motion.js'
import type { DrawingProps } from '../types.js'

import { Sheet } from './sheet.js'

// Closed, the light finds it, it parts, it stays a moment, it closes.
const premiere = [1000, 900, 900, 1400]

/** A curtain that parts just enough to peek, for what is coming soon. */
export function ComingSoonDrawing({ animate = true, ...props }: DrawingProps): ReactElement {
  const [step, ref] = useTimeline(premiere, animate, 2)
  const lit = step > 0
  const open = step >= 2
  const gap = open ? 1.4 : 0
  const left = 5 - gap
  const right = 5 + gap
  const folds = [0.2, 0.4, 0.6, 0.8]

  return (
    <Sheet {...props} ref={ref} ground shift={[1, 1]}>
      <Blueprint.Shape x={0} y={0} width={10} height={7} radius={0.25} guides points />
      <Blueprint.Line from={[0.4, 0.7]} to={[9.6, 0.7]} />

      {/* What waits behind, only sketched. */}
      <Blueprint.Layer shown={open} delay={250}>
        <Blueprint.Shape
          x={4.25}
          y={4.5}
          width={1.5}
          height={2.5}
          radius={0.2}
          ink="ghost"
          hatched
        />
        <Blueprint.Label at={[5, 3.5]} size="large">
          ?
        </Blueprint.Label>
      </Blueprint.Layer>

      {/* The beam falls from above as the lamp comes on. */}
      <Blueprint.Layer shown={lit}>
        <Blueprint.Line from={[4.7, -1]} to={[lit ? 3.4 : 4.7, lit ? 7 : -1]} ink="ghost" />
        <Blueprint.Line from={[5.3, -1]} to={[lit ? 6.6 : 5.3, lit ? 7 : -1]} ink="ghost" />
      </Blueprint.Layer>
      <Blueprint.Shape x={4.5} y={-1.4} width={1} height={0.45} radius={0.15} />

      <Blueprint.Path
        points={[
          [0.4, 0.7],
          [left, 0.7],
          [left, 7],
          [0.4, 7],
        ]}
        closed
      />
      <Blueprint.Path
        points={[
          [right, 0.7],
          [9.6, 0.7],
          [9.6, 7],
          [right, 7],
        ]}
        closed
      />
      {folds.map((fold) => (
        <Blueprint.Line
          key={fold}
          from={[0.4 + (left - 0.4) * fold, 0.7]}
          to={[0.4 + (left - 0.4) * fold * 0.92, 7]}
          ink="ghost"
        />
      ))}
      {folds.map((fold) => (
        <Blueprint.Line
          key={fold}
          from={[9.6 - (9.6 - right) * fold, 0.7]}
          to={[9.6 - (9.6 - right) * fold * 0.92, 7]}
          ink="ghost"
        />
      ))}
      <Blueprint.Layer shown={open}>
        <Blueprint.Dimension from={[left, 8.1]} to={[right, 8.1]} label={open ? '28%' : '0%'} />
      </Blueprint.Layer>
    </Sheet>
  )
}
