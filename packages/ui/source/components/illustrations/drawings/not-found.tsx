import type { ReactElement } from 'react'

import { Blueprint } from '../blueprint.js'
import { useTimeline } from '../motion.js'
import type { DrawingProps } from '../types.js'

import { Sheet } from './sheet.js'

/** Where the glass looks, one place after another, before it gives up in a corner. */
const looks = [
  [1.4, 2.1],
  [7.5, 2.3],
  [2, 3.9],
  [7.6, 3.9],
] as const
const searching = [900, 900, 900, 2200]

/** A glass going over an empty page, for what is not found. */
export function NotFoundDrawing({ animate = true, ...props }: DrawingProps): ReactElement {
  const [step, ref] = useTimeline(searching, animate, 3)
  const [x, y] = looks[step] ?? looks[3]
  const gaveUp = step === 3

  return (
    <Sheet {...props} ref={ref} shift={[0.5, 0.5]} code="404">
      <Blueprint.Shape x={0} y={0} width={11} height={7} radius={0.6} guides points />
      <Blueprint.Line from={[0, 1.25]} to={[11, 1.25]} />
      {[0, 1, 2].map((dot) => (
        <Blueprint.Shape
          key={dot}
          x={0.45 + dot * 0.5}
          y={0.5}
          width={0.25}
          height={0.25}
          radius={0.125}
        />
      ))}
      <Blueprint.Shape x={2.5} y={0.3} width={6} height={0.65} radius={0.3} />
      {/* The address asked for. */}
      <Blueprint.Shape
        x={2.9}
        y={0.5}
        width={1 + step * 1.1}
        height={0.25}
        radius={0.1}
        ink="ghost"
      />
      <Blueprint.Shape x={1} y={2} width={9} height={4.25} radius={0.4} ink="ghost" />
      {/* Where it has already looked and found nothing. */}
      {looks.slice(0, 3).map(([left, top], index) => (
        <Blueprint.Layer key={index} shown={step > index}>
          <Blueprint.Shape x={left} y={top} width={2} height={2} radius={1} ink="ghost" />
          <Blueprint.Cross at={[left + 1, top + 1]} />
        </Blueprint.Layer>
      ))}
      <Blueprint.Layer shown={gaveUp} delay={250}>
        <Blueprint.Label at={[5.5, 4.1]} size="large">
          404
        </Blueprint.Label>
      </Blueprint.Layer>
      <Blueprint.Shape x={x} y={y} width={2} height={2} radius={1} points />
      <Blueprint.Line from={[x + 1.7, y + 1.7]} to={[x + 2.6, y + 2.6]} />
    </Sheet>
  )
}
