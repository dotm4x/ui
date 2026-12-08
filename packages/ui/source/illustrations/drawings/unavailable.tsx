import type { ReactElement } from 'react'

import { Blueprint } from '../blueprint.js'
import { useTimeline } from '../motion.js'
import type { DrawingProps } from '../types.js'

import { Sheet } from './sheet.js'

// Rests short of the wall, measures what is left, reaches, falls back.
const attempt = [900, 800, 1100, 700]

/** A server whose plug does not reach the wall, for what is not available. */
export function UnavailableDrawing({ animate = true, ...props }: DrawingProps): ReactElement {
  const [step, ref] = useTimeline(attempt, animate, 1)
  const reaching = step === 2
  const fallen = step === 3
  const plug = reaching ? 6.9 : 6.2
  const height = fallen ? 3.7 : 3
  const tip = plug + 2

  return (
    <Sheet {...props} ref={ref} ground shift={[0.5, 2]} code="503">
      <Blueprint.Shape x={0} y={0} width={4} height={6} radius={0.4} guides points />
      {[0, 1, 2].map((slot) => (
        <Blueprint.Layer key={slot} shown>
          <Blueprint.Shape x={0.4} y={0.45 + slot * 1.8} width={3.2} height={1.4} radius={0.2} />
          <Blueprint.Shape x={0.75} y={1 + slot * 1.8} width={0.3} height={0.3} radius={0.15} />
          <Blueprint.Line
            from={[1.75, 0.95 + slot * 1.8]}
            to={[3.25, 0.95 + slot * 1.8]}
            ink="ghost"
          />
          <Blueprint.Line
            from={[1.75, 1.35 + slot * 1.8]}
            to={[3.25, 1.35 + slot * 1.8]}
            ink="ghost"
          />
        </Blueprint.Layer>
      ))}
      {/* A lamp looks for the network, one slot after another. */}
      {[0, 1, 2].map((slot) => (
        <Blueprint.Layer key={slot} shown={reaching} delay={slot * 220}>
          <Blueprint.Shape
            x={0.75}
            y={1 + slot * 1.8}
            width={0.3}
            height={0.3}
            radius={0.15}
            ink="accent"
            hatched
          />
        </Blueprint.Layer>
      ))}
      <Blueprint.Path
        points={[
          [3.6, 4.75],
          [4.75, 4.75],
          [5.25, height],
          [plug, height],
        ]}
      />
      <Blueprint.Shape x={plug} y={height - 0.7} width={1.2} height={1.4} radius={0.35} points />
      <Blueprint.Shape x={plug + 1.2} y={height - 0.45} width={0.8} height={0.2} />
      <Blueprint.Shape x={plug + 1.2} y={height + 0.25} width={0.8} height={0.2} />
      <Blueprint.Shape x={9.75} y={1.5} width={1.5} height={3} radius={0.35} guides points />
      <Blueprint.Shape x={10.15} y={2.5} width={0.5} height={0.3} ink="ghost" />
      <Blueprint.Shape x={10.15} y={3.2} width={0.5} height={0.3} ink="ghost" />
      <Blueprint.Layer shown={step === 1 || reaching}>
        <Blueprint.Line from={[tip, height]} to={[9.75, 3]} ink="ghost" />
        <Blueprint.Line from={[tip, height + 0.9]} to={[tip, 5.5]} ink="ghost" />
        <Blueprint.Line from={[9.75, 4.75]} to={[9.75, 5.5]} ink="ghost" />
        <Blueprint.Dimension
          from={[tip, 5.25]}
          to={[9.75, 5.25]}
          label={reaching ? '9cm' : '16cm'}
          ink="accent"
        />
      </Blueprint.Layer>
    </Sheet>
  )
}
