import type { ReactElement } from 'react'

import { Blueprint } from '../blueprint.js'
import { useTimeline } from '../motion.js'
import type { DrawingProps } from '../types.js'

import { Sheet } from './sheet.js'

// Each wave goes further, and the last one dies before it arrives.
const beats = [600, 600, 900, 1600]

/** An antenna whose signal does not arrive, for when there is no connection. */
export function OfflineDrawing({ animate = true, ...props }: DrawingProps): ReactElement {
  const [step, ref] = useTimeline(beats, animate, 3)
  const lost = step === 3

  return (
    <Sheet {...props} ref={ref} ground shift={[0.5, 1]}>
      <Blueprint.Path
        points={[
          [1, 7],
          [2.5, 2.5],
          [4, 7],
        ]}
      />
      <Blueprint.Path
        points={[
          [1.35, 6],
          [3.3, 5],
          [1.95, 4.1],
          [2.8, 3.4],
        ]}
        ink="ghost"
      />
      <Blueprint.Shape x={2.15} y={1.8} width={0.7} height={0.7} radius={0.35} points />
      {[1.1, 2.1, 3.1].map((radius, wave) => (
        <Blueprint.Layer key={radius} shown={step > wave || (step === wave && wave === 0)}>
          <Blueprint.Path
            points={Array.from({ length: 9 }, (_, index) => {
              const angle = ((index - 4) / 4) * 0.8

              return [2.5 + Math.cos(angle) * radius, 2.15 + Math.sin(angle) * radius] as const
            })}
            ink={wave === 2 ? 'ghost' : 'solid'}
          />
        </Blueprint.Layer>
      ))}
      <Blueprint.Layer shown={lost}>
        <Blueprint.Line from={[6.4, 1.65]} to={[7.4, 2.65]} ink="accent" />
        <Blueprint.Line from={[7.4, 1.65]} to={[6.4, 2.65]} ink="accent" />
      </Blueprint.Layer>
      <Blueprint.Shape x={8} y={1} width={3} height={5.5} radius={0.6} guides points />
      <Blueprint.Line from={[9, 1.5]} to={[10, 1.5]} />
      {[0, 1, 2, 3].map((bar) => (
        <Blueprint.Shape
          key={bar}
          x={8.65 + bar * 0.45}
          y={4 - bar * 0.4}
          width={0.3}
          height={0.5 + bar * 0.4}
          ink="ghost"
        />
      ))}
    </Sheet>
  )
}
