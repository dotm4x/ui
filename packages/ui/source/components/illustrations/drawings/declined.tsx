import type { ReactElement } from 'react'

import { Blueprint } from '../blueprint.js'
import { useTimeline } from '../motion.js'
import type { DrawingProps } from '../types.js'

import { Sheet } from './sheet.js'

// The card comes, goes in, the reader thinks, and hands it back.
const beats = [800, 900, 900, 2000]

/** A card that a reader hands back, for a payment that was declined. */
export function DeclinedDrawing({ animate = true, ...props }: DrawingProps): ReactElement {
  const [step, ref] = useTimeline(beats, animate, 3)
  // The top of the card, and how much of it the reader has not taken.
  const top = [-0.4, 1.8, 1.8, 0.2][step] ?? 0.2
  const shown = Math.min(2.4, 2.8 - top)
  const refused = step === 3

  return (
    <Sheet {...props} ref={ref} ground code="402">
      <Blueprint.Shape x={3.6} y={top} width={4.8} height={shown} radius={0.3} points />
      <Blueprint.Layer shown={shown > 1.6}>
        <Blueprint.Shape x={4.1} y={top + 0.45} width={0.9} height={0.7} radius={0.15} />
        <Blueprint.Line from={[4.55, top + 0.45]} to={[4.55, top + 1.15]} ink="ghost" />
        {[0, 1, 2, 3].map((group) => (
          <Blueprint.Line
            key={group}
            from={[4.1 + group * 1.05, top + 1.6]}
            to={[4.85 + group * 1.05, top + 1.6]}
          />
        ))}
      </Blueprint.Layer>
      <Blueprint.Shape x={2.5} y={2.8} width={7} height={5.2} radius={0.6} guides points />
      <Blueprint.Shape x={3.3} y={2.8} width={5.4} height={0.25} radius={0.1} hatched />
      <Blueprint.Shape x={3.25} y={3.6} width={5.5} height={1.8} radius={0.25} />
      <Blueprint.Layer shown={step === 2}>
        {[0, 1, 2].map((dot) => (
          <Blueprint.Layer key={dot} delay={dot * 180}>
            <Blueprint.Shape x={5.2 + dot * 0.65} y={4.35} width={0.3} height={0.3} radius={0.15} />
          </Blueprint.Layer>
        ))}
      </Blueprint.Layer>
      <Blueprint.Layer shown={refused} delay={150}>
        <Blueprint.Line from={[5.5, 4]} to={[6.5, 5]} ink="accent" />
        <Blueprint.Line from={[6.5, 4]} to={[5.5, 5]} ink="accent" />
      </Blueprint.Layer>
      {Array.from({ length: 6 }, (_, key) => (
        <Blueprint.Shape
          key={key}
          x={4.05 + (key % 3) * 1.4}
          y={5.9 + Math.floor(key / 3) * 0.85}
          width={1.1}
          height={0.55}
          radius={0.15}
          ink="ghost"
        />
      ))}
    </Sheet>
  )
}
