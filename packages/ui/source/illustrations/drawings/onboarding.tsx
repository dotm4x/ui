import type { ReactElement } from 'react'

import { Blueprint } from '../blueprint.js'
import { useTimeline } from '../motion.js'
import type { DrawingProps } from '../types.js'

import { Sheet } from './sheet.js'

/** The stops of the route, from where one starts. */
const stops = [
  [1.25, 5.5],
  [3.25, 3],
  [6, 4.5],
  [8.75, 2],
] as const
const beats = [900, 900, 900, 2200]

/** A route being traced across a map, for the first steps of someone new. */
export function OnboardingDrawing({ animate = true, ...props }: DrawingProps): ReactElement {
  const [step, ref] = useTimeline(beats, animate, 3)

  return (
    <Sheet {...props} ref={ref} shift={[1, 0.5]} code={`${String(step + 1)}/4`}>
      <Blueprint.Path
        points={[
          [0, 0.75],
          [3.33, 0],
          [6.66, 0.75],
          [10, 0],
          [10, 6.25],
          [6.66, 7],
          [3.33, 6.25],
          [0, 7],
        ]}
        closed
      />
      <Blueprint.Line from={[3.33, 0]} to={[3.33, 6.25]} ink="ghost" />
      <Blueprint.Line from={[6.66, 0.75]} to={[6.66, 7]} ink="ghost" />
      {/* The land: a lake, a wood, and where north is. */}
      <Blueprint.Path
        points={[
          [4.2, 1.4],
          [5, 1],
          [5.9, 1.5],
          [5.7, 2.3],
          [4.7, 2.5],
          [4.1, 2],
        ]}
        closed
        ink="ghost"
        hatched
      />
      {[
        [1, 2.2],
        [1.6, 2.6],
        [7.6, 5.6],
        [8.2, 5.2],
        [8.8, 5.7],
      ].map(([x = 0, y = 0]) => (
        <Blueprint.Path
          key={`${String(x)}-${String(y)}`}
          points={[
            [x - 0.25, y],
            [x, y - 0.6],
            [x + 0.25, y],
          ]}
          closed
        />
      ))}
      <Blueprint.Shape x={0.5} y={0.9} width={0.9} height={0.9} radius={0.45} ink="ghost" />
      <Blueprint.Path
        points={[
          [0.8, 1.5],
          [0.95, 0.75],
          [1.1, 1.5],
        ]}
      />
      {/* Stops not reached yet wait on the last one that was, so the route grows out of it. */}
      <Blueprint.Path
        points={stops.map((stop, index) => (index <= step ? stop : (stops[step] ?? stop)))}
        ink="accent"
      />
      {stops.map(([x, y], index) => (
        <Blueprint.Layer key={index} shown={index <= step} delay={300}>
          <Blueprint.Shape x={x - 0.3} y={y - 0.3} width={0.6} height={0.6} radius={0.3} points />
          <Blueprint.Label at={[x, y + 0.8]}>{String(index + 1)}</Blueprint.Label>
        </Blueprint.Layer>
      ))}
      <Blueprint.Layer shown={step === 3} delay={500}>
        <Blueprint.Line from={[8.75, 1.7]} to={[8.75, 0.5]} />
        <Blueprint.Path
          points={[
            [8.75, 0.5],
            [9.6, 0.85],
            [8.75, 1.2],
          ]}
          hatched
        />
      </Blueprint.Layer>
    </Sheet>
  )
}
