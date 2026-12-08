import type { ReactElement } from 'react'

import { Blueprint } from '../blueprint.js'
import { useTimeline } from '../motion.js'
import type { DrawingProps } from '../types.js'

import { Sheet } from './sheet.js'

const beats = [900, 900, 900, 2000]
/** How much sand is left above, from full to none. */
const left = [1, 0.66, 0.33, 0]

/** An hourglass running out, for a session or an offer that has expired. */
export function ExpiredDrawing({ animate = true, ...props }: DrawingProps): ReactElement {
  const [step, ref] = useTimeline(beats, animate, 3)
  const above = left[step] ?? 1
  const fallen = 1 - above

  return (
    <Sheet {...props} ref={ref} ground shift={[2.5, 0]} code={`0:0${String(3 - step)}`}>
      <Blueprint.Line from={[1.2, 0.6]} to={[1.2, 7.4]} />
      <Blueprint.Line from={[5.8, 0.6]} to={[5.8, 7.4]} />
      <Blueprint.Dimension from={[-0.4, 0]} to={[-0.4, 8]} label="3min" />
      <Blueprint.Shape x={1} y={0} width={5} height={0.6} radius={0.2} points />
      <Blueprint.Shape x={1} y={7.4} width={5} height={0.6} radius={0.2} points />
      <Blueprint.Path
        points={[
          [1.5, 0.6],
          [1.5, 1.5],
          [3.25, 3.7],
          [3.25, 4.3],
          [1.5, 6.5],
          [1.5, 7.4],
        ]}
      />
      <Blueprint.Path
        points={[
          [5.5, 0.6],
          [5.5, 1.5],
          [3.75, 3.7],
          [3.75, 4.3],
          [5.5, 6.5],
          [5.5, 7.4],
        ]}
      />
      <Blueprint.Path
        points={[
          [3.5 - 1.7 * above, 3.7 - 2.1 * above],
          [3.5 + 1.7 * above, 3.7 - 2.1 * above],
          [3.5, 3.7],
        ]}
        closed
        hatched
      />
      <Blueprint.Layer shown={above > 0}>
        <Blueprint.Line from={[3.5, 3.7]} to={[3.5, 7.3]} ink="ghost" />
      </Blueprint.Layer>
      <Blueprint.Path
        points={[
          [1.6, 7.3],
          [3.5, 7.3 - 2.2 * fallen],
          [5.4, 7.3],
        ]}
        closed
        hatched
      />
    </Sheet>
  )
}
