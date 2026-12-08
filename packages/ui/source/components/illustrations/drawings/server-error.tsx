import type { ReactElement } from 'react'

import { Blueprint } from '../blueprint.js'
import { useTimeline } from '../motion.js'
import type { DrawingProps } from '../types.js'

import { Sheet } from './sheet.js'

/** The outline of a gear: four places for each tooth. */
function gear(x: number, y: number, radius: number, teeth: number): (readonly [number, number])[] {
  return Array.from({ length: teeth * 4 }, (_, index) => {
    const angle = ((index - 0.5) / (teeth * 4)) * Math.PI * 2
    const reach = index % 4 < 2 ? radius : radius - 0.4

    return [x + Math.cos(angle) * reach, y + Math.sin(angle) * reach] as const
  })
}

// They turn, turn, jam and kick back, and a tooth comes off.
const beats = [900, 900, 500, 2000]

/** Two gears that jam and lose a tooth, for what failed on the server. */
export function ServerErrorDrawing({ animate = true, ...props }: DrawingProps): ReactElement {
  const [step, ref] = useTimeline(beats, animate, 3)
  const turn = [0, 30, 48, 40][step] ?? 0
  const broken = step === 3

  return (
    <Sheet {...props} ref={ref} ground shift={[0.5, 1]} code="500">
      <Blueprint.Layer rotate={turn} about={[3.25, 3]}>
        <Blueprint.Path points={gear(3.25, 3, 2.75, 12)} closed />
        <Blueprint.Shape x={2.25} y={2} width={2} height={2} radius={1} />
        <Blueprint.Line from={[3.25, 2]} to={[3.25, 0.9]} ink="ghost" />
        {[
          [3.25, 1.35],
          [4.9, 3],
          [3.25, 4.65],
          [1.6, 3],
        ].map(([x = 0, y = 0]) => (
          <Blueprint.Shape
            key={`${String(x)}-${String(y)}`}
            x={x - 0.3}
            y={y - 0.3}
            width={0.6}
            height={0.6}
            radius={0.3}
          />
        ))}
      </Blueprint.Layer>
      <Blueprint.Cross at={[3.25, 3]} />
      <Blueprint.Layer rotate={-turn * 1.5} about={[7.75, 3]}>
        <Blueprint.Path points={gear(7.75, 3, 1.9, 8)} closed />
        <Blueprint.Shape x={7.1} y={2.35} width={1.3} height={1.3} radius={0.65} />
      </Blueprint.Layer>
      <Blueprint.Cross at={[7.75, 3]} />
      {/* The bar that holds both axles. */}
      <Blueprint.Shape x={3.25} y={5.9} width={4.5} height={0.35} radius={0.15} />
      <Blueprint.Line from={[3.25, 3]} to={[3.25, 5.9]} ink="ghost" />
      <Blueprint.Line from={[7.75, 3]} to={[7.75, 5.9]} ink="ghost" />
      <Blueprint.Layer shown={step === 2}>
        <Blueprint.Line from={[5.7, 1.9]} to={[5.5, 1.1]} ink="accent" />
        <Blueprint.Line from={[6.1, 1.9]} to={[6.5, 1.2]} ink="accent" />
        <Blueprint.Line from={[6.4, 2.2]} to={[7.1, 1.9]} ink="accent" />
      </Blueprint.Layer>
      <Blueprint.Layer
        shown={step >= 2}
        rotate={broken ? 140 : 0}
        about={[broken ? 9.6 : 5.9, broken ? 6.7 : 3]}
      >
        <Blueprint.Shape
          x={broken ? 9.4 : 5.7}
          y={broken ? 6.5 : 2.8}
          width={0.4}
          height={0.4}
          ink="accent"
          hatched
        />
      </Blueprint.Layer>
    </Sheet>
  )
}
