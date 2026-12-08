import type { ReactElement } from 'react'

import { Blueprint } from '../blueprint.js'
import { useTimeline } from '../motion.js'
import type { DrawingProps } from '../types.js'

import { Sheet } from './sheet.js'

// The page waits, the stamp comes over its empty corner, presses, and lifts off its mark.
const beats = [800, 800, 600, 2400]

/** A stamp leaving a check on a page, for what went through. */
export function SuccessDrawing({ animate = true, ...props }: DrawingProps): ReactElement {
  const [step, ref] = useTimeline(beats, animate, 3)
  const marked = step === 3
  // The foot of the stamp, and where it is across the page.
  const foot = [2.4, 3.6, 6.4, 3][step] ?? 3
  const x = marked ? 10.4 : 7.3

  return (
    <Sheet {...props} ref={ref} ground code="1/1">
      <Blueprint.Path
        points={[
          [1, 0.5],
          [7.5, 0.5],
          [9, 2],
          [9, 8],
          [1, 8],
        ]}
        closed
      />
      <Blueprint.Path
        points={[
          [7.5, 0.5],
          [7.5, 2],
          [9, 2],
        ]}
      />
      <Blueprint.Shape x={2} y={1.4} width={2.5} height={0.6} radius={0.15} />
      {[2.9, 3.5, 4.1, 4.7].map((y, row) => (
        <Blueprint.Line key={y} from={[2, y]} to={[8 - row * 0.6, y]} ink="ghost" />
      ))}
      <Blueprint.Line from={[2, 6.9]} to={[4.5, 6.9]} />
      <Blueprint.Shape x={6.1} y={5.2} width={2.4} height={2.4} radius={1.2} ink="ghost" />
      <Blueprint.Layer shown={marked}>
        <Blueprint.Shape x={6.1} y={5.2} width={2.4} height={2.4} radius={1.2} ink="accent" />
        <Blueprint.Shape x={6.4} y={5.5} width={1.8} height={1.8} radius={0.9} ink="accent" />
        <Blueprint.Path
          points={[
            [6.75, 6.4],
            [7.15, 6.8],
            [7.9, 6],
          ]}
          ink="accent"
        />
      </Blueprint.Layer>
      <Blueprint.Shape x={x - 0.65} y={foot - 2.6} width={1.3} height={1.3} radius={0.65} points />
      <Blueprint.Path
        points={[
          [x - 0.3, foot - 1.35],
          [x - 0.45, foot - 0.5],
          [x + 0.45, foot - 0.5],
          [x + 0.3, foot - 1.35],
        ]}
      />
      <Blueprint.Shape x={x - 1.2} y={foot - 0.5} width={2.4} height={0.5} radius={0.15} points />
    </Sheet>
  )
}
