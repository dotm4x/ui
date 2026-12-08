import type { ReactElement } from 'react'

import { Blueprint } from '../blueprint.js'
import { useTimeline } from '../motion.js'
import type { DrawingProps } from '../types.js'

import { Sheet } from './sheet.js'

// Shut, pulled out, looked into, and left there with nothing to show.
const beats = [800, 900, 900, 2200]

/** A file drawer pulled out with nothing in it, for what has no data yet. */
export function NoDataDrawing({ animate = true, ...props }: DrawingProps): ReactElement {
  const [step, ref] = useTimeline(beats, animate, 2)
  const out = step > 0 ? 5 : 0

  return (
    <Sheet {...props} ref={ref} ground code="0">
      <Blueprint.Shape x={0.5} y={0.5} width={4.5} height={7.5} radius={0.2} guides points />
      {[0.9, 5.6].map((y) => (
        <Blueprint.Layer key={y}>
          <Blueprint.Shape x={0.9} y={y} width={3.7} height={2} radius={0.15} />
          <Blueprint.Shape x={2} y={y + 0.4} width={1.5} height={0.45} radius={0.1} ink="ghost" />
          <Blueprint.Line from={[2.25, y + 1.4]} to={[3.25, y + 1.4]} />
        </Blueprint.Layer>
      ))}
      <Blueprint.Layer shown={step === 0}>
        <Blueprint.Shape x={0.9} y={3.25} width={3.7} height={2} radius={0.15} />
        <Blueprint.Line from={[2.25, 4.25]} to={[3.25, 4.25]} />
      </Blueprint.Layer>
      {/* The middle drawer, seen from the side as it comes out. */}
      <Blueprint.Layer shown={step > 0}>
        <Blueprint.Path
          points={[
            [5, 3.5],
            [5, 5],
            [5 + out, 5],
            [5 + out, 3.5],
          ]}
        />
        <Blueprint.Shape x={5 + out} y={3.15} width={0.5} height={2.15} radius={0.1} points />
        <Blueprint.Shape x={5.5 + out} y={4} width={0.4} height={0.45} radius={0.1} />
      </Blueprint.Layer>
      {/* Where files would hang. */}
      <Blueprint.Layer shown={step >= 2}>
        {[0, 1, 2].map((file) => (
          <Blueprint.Layer key={file} delay={file * 150}>
            <Blueprint.Path
              points={[
                [5.6 + file * 1.4, 3.5],
                [5.6 + file * 1.4, 2.6],
                [6.6 + file * 1.4, 2.6],
                [6.6 + file * 1.4, 3.5],
              ]}
              ink="ghost"
            />
          </Blueprint.Layer>
        ))}
      </Blueprint.Layer>
      <Blueprint.Layer shown={step > 0}>
        <Blueprint.Dimension from={[5, 6.2]} to={[5 + out, 6.2]} label="40cm" />
      </Blueprint.Layer>
    </Sheet>
  )
}
