import type { ReactElement } from 'react'

import { Blueprint } from '../blueprint.js'
import { useTimeline } from '../motion.js'
import type { DrawingProps } from '../types.js'

import { arc, Sheet } from './sheet.js'

/** A spanner that fits the nut: its jaws hold two faces, and the handle runs to the right. */
const spanner = [
  ...arc(4, 4, 2.1, 212, 340, 10),
  [10.4, 3.35] as const,
  ...arc(10.4, 4, 0.65, 270, 450, 8),
  [10.4, 4.65] as const,
  ...arc(4, 4, 2.1, 20, 148, 10),
  ...arc(4, 4, 1.2, 120, -120, 4),
]
const nut = arc(4, 4, 1.2, 0, 300, 5)
// The spanner comes onto the nut, turns it a sixth, backs off and swings round.
const beats = [800, 1100, 600, 900]

/** A spanner tightening a nut, for what is under maintenance. */
export function MaintenanceDrawing({ animate = true, ...props }: DrawingProps): ReactElement {
  const [step, ref] = useTimeline(beats, animate, 1)
  const turned = step === 1 || step === 2 ? 60 : 0
  // The jaws hold two faces of the nut, so both turn by the same.
  const angle = turned - 30

  return (
    <Sheet {...props} ref={ref}>
      <Blueprint.Shape x={1} y={1} width={6} height={6} radius={3} ink="ghost" />
      <Blueprint.Line from={[0, 4]} to={[12, 4]} ink="ghost" />
      <Blueprint.Line from={[4, 0]} to={[4, 7.1]} ink="ghost" />
      <Blueprint.Layer rotate={angle} about={[4, 4]}>
        <Blueprint.Path points={nut} closed />
      </Blueprint.Layer>
      <Blueprint.Shape x={3.35} y={3.35} width={1.3} height={1.3} radius={0.65} points />
      <Blueprint.Cross at={[4, 4]} />
      <Blueprint.Layer rotate={angle} about={[4, 4]}>
        <Blueprint.Path points={spanner} closed />
        <Blueprint.Shape x={10.05} y={3.65} width={0.7} height={0.7} radius={0.35} />
        <Blueprint.Line from={[6.8, 3.75]} to={[9.4, 3.75]} ink="ghost" />
        <Blueprint.Line from={[6.8, 4.25]} to={[9.4, 4.25]} ink="ghost" />
      </Blueprint.Layer>
      <Blueprint.Layer shown={step === 1}>
        <Blueprint.Path points={arc(4, 4, 3.6, -30, -30 + turned)} ink="accent" />
        <Blueprint.Label at={[8.1, 4.6]}>60°</Blueprint.Label>
      </Blueprint.Layer>
      <Blueprint.Dimension from={[2.8, 7.75]} to={[5.2, 7.75]} label="19mm" />
    </Sheet>
  )
}
