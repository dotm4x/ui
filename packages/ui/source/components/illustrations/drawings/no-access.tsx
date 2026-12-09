import type { ReactElement } from 'react'

import { Blueprint } from '../blueprint.js'
import { useTimeline } from '../motion.js'
import type { DrawingProps } from '../types.js'

import { arc, Sheet } from './sheet.js'

// A key that is not the right one: it comes, it does not fit, the lock shakes it off.
const beats = [900, 800, 250, 250, 1800]

/** A padlock that will not take the key, for what someone may not open. */
export function NoAccessDrawing({ animate = true, ...props }: DrawingProps): ReactElement {
  const [step, ref] = useTimeline(beats, animate, 4)
  // Two quick shakes.
  const shake = [0, 0, 5, -5, 0][step] ?? 0
  const key = [9.4, 6.9, 7.2, 7.2, 8.4][step] ?? 8.4
  const refused = step === 4

  return (
    <Sheet {...props} ref={ref} ground code="403">
      <Blueprint.Layer rotate={shake} about={[4, 5.5]}>
        {/* The shackle, two bars bent over. */}
        <Blueprint.Path points={[[2.2, 3.5], ...arc(4, 2.4, 1.8, 180, 360, 14), [5.8, 3.5]]} />
        <Blueprint.Path points={[[2.8, 3.5], ...arc(4, 2.4, 1.2, 180, 360, 14), [5.2, 3.5]]} />
        <Blueprint.Shape x={1.25} y={3.5} width={5.5} height={4.5} radius={0.7} guides points />
        <Blueprint.Shape x={1.75} y={4} width={4.5} height={3.5} radius={0.4} ink="ghost" />
        <Blueprint.Shape x={3.45} y={4.9} width={1.1} height={1.1} radius={0.55} />
        <Blueprint.Path
          points={[
            [3.75, 5.95],
            [3.55, 6.9],
            [4.45, 6.9],
            [4.25, 5.95],
          ]}
        />
      </Blueprint.Layer>
      <Blueprint.Line from={[key, 5.45]} to={[key + 1.8, 5.45]} />
      <Blueprint.Path
        points={[
          [key, 5.45],
          [key, 6],
          [key + 0.3, 6],
          [key + 0.3, 5.75],
          [key + 0.6, 5.75],
          [key + 0.6, 6.1],
          [key + 0.9, 6.1],
          [key + 0.9, 5.45],
        ]}
      />
      <Blueprint.Shape x={key + 1.8} y={4.75} width={1.4} height={1.4} radius={0.7} points />
      <Blueprint.Shape x={key + 2.3} y={5.25} width={0.4} height={0.4} radius={0.2} />
      <Blueprint.Layer shown={refused}>
        <Blueprint.Line from={[7.1, 5.1]} to={[7.8, 5.8]} ink="accent" />
        <Blueprint.Line from={[7.8, 5.1]} to={[7.1, 5.8]} ink="accent" />
      </Blueprint.Layer>
      <Blueprint.Dimension from={[2.2, -0.2]} to={[5.8, -0.2]} label="36mm" />
    </Sheet>
  )
}
