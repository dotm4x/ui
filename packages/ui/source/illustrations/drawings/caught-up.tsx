import type { ReactElement } from 'react'

import { Blueprint } from '../blueprint.js'
import { useTimeline } from '../motion.js'
import type { DrawingProps } from '../types.js'

import { arc, Sheet } from './sheet.js'

/** The front of a mailbox: straight sides and a round top. */
function mouth(left: number): (readonly [number, number])[] {
  return [[left, 5], ...arc(left + 1.5, 3, 1.5, 180, 360, 10), [left + 3, 5]]
}

// The flag is up, the door drops, the letter comes out, the door shuts and the flag falls.
const beats = [900, 700, 900, 2200]

/** A mailbox being emptied, for when there is nothing left to see. */
export function CaughtUpDrawing({ animate = true, ...props }: DrawingProps): ReactElement {
  const [step, ref] = useTimeline(beats, animate, 3)
  const open = step === 1 || step === 2
  const out = step === 2
  const done = step === 3
  const letter = out ? 0.4 : 2.1

  return (
    <Sheet {...props} ref={ref} ground code={done ? '0' : '1'}>
      {/* The post. */}
      <Blueprint.Shape x={6} y={5.4} width={0.8} height={2.6} />
      <Blueprint.Shape x={5.4} y={5} width={4} height={0.4} />
      {/* The box, seen from a corner: its mouth, and its length running back. */}
      <Blueprint.Path points={mouth(3)} closed />
      <Blueprint.Path
        points={[[3.4, 4.6], ...arc(4.5, 3, 1.1, 180, 360, 10), [5.6, 4.6]]}
        ink="ghost"
      />
      <Blueprint.Path
        points={[
          [4.5, 1.5],
          [9.5, 1.5],
        ]}
      />
      <Blueprint.Path points={arc(9.5, 3, 1.5, 270, 360, 6)} />
      <Blueprint.Path
        points={[
          [11, 3],
          [11, 5],
          [6, 5],
        ]}
      />
      <Blueprint.Line from={[6, 3]} to={[11, 3]} ink="ghost" />
      <Blueprint.Layer shown={open}>
        <Blueprint.Path
          points={[
            [3, 5],
            [1.5, 6.6],
            [4.5, 6.6],
            [6, 5],
          ]}
        />
      </Blueprint.Layer>
      <Blueprint.Layer shown={step === 1 || out}>
        <Blueprint.Shape x={letter} y={3.4} width={2.4} height={1.5} radius={0.1} points={out} />
        <Blueprint.Path
          points={[
            [letter, 3.4],
            [letter + 1.2, 4.3],
            [letter + 2.4, 3.4],
          ]}
        />
      </Blueprint.Layer>
      <Blueprint.Layer rotate={done ? 90 : 0} about={[8.5, 3.6]}>
        <Blueprint.Line from={[8.5, 3.6]} to={[8.5, 0.4]} />
        <Blueprint.Path
          points={[
            [8.5, 0.4],
            [10, 0.4],
            [10, 1.4],
            [8.5, 1.4],
          ]}
          hatched
        />
      </Blueprint.Layer>
      <Blueprint.Shape x={8.25} y={3.35} width={0.5} height={0.5} radius={0.25} points />
    </Sheet>
  )
}
