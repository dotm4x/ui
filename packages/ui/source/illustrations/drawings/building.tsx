import type { ReactElement } from 'react'

import { Blueprint } from '../blueprint.js'
import { useTimeline } from '../motion.js'
import type { DrawingProps } from '../types.js'

import { Sheet } from './sheet.js'

/** A lattice between two rails, as in the mast and the arm of a crane. */
function lattice(
  from: readonly [number, number],
  to: readonly [number, number],
  across: readonly [number, number],
  bays: number,
): (readonly [number, number])[] {
  return Array.from({ length: bays + 1 }, (_, bay) => {
    const side = bay % 2

    return [
      from[0] + ((to[0] - from[0]) * bay) / bays + across[0] * side,
      from[1] + ((to[1] - from[1]) * bay) / bays + across[1] * side,
    ] as const
  })
}

const floors = 3
const supply = 4.5
const site = 9
// The plan, then for each floor: hook it, lift it, carry it, set it down. Then it holds.
const works = [900, ...Array.from({ length: floors }, () => [600, 900, 900, 1100]).flat(), 2200]

/** A crane raising a building floor by floor, for what is under construction. */
export function BuildingDrawing({ animate = true, ...props }: DrawingProps): ReactElement {
  const [step, ref] = useTimeline(works, animate, 7)
  const planned = step > 0
  const done = step > floors * 4
  const floor = done ? floors : Math.max(Math.floor((step - 1) / 4), 0)
  const move = done || !planned ? 0 : (step - 1) % 4
  const built = done ? floors : floor + (move === 3 ? 1 : 0)
  const trolley = move >= 2 ? site : supply
  // On the ground to take a load, high to carry it, and down on the last floor to leave it.
  const hook = [7, 3, 3, 7 - floor][move] ?? 3

  return (
    <Sheet
      {...props}
      ref={ref}
      ground
      shift={[0.25, 0]}
      code={`${String(built)}/${String(floors)}`}
    >
      <Blueprint.Path
        points={[
          [1, 8],
          [1, 0.5],
        ]}
      />
      <Blueprint.Path
        points={[
          [2, 8],
          [2, 0.5],
        ]}
      />
      <Blueprint.Path points={lattice([1, 8], [1, 1], [1, 0], 7)} ink="ghost" />
      <Blueprint.Path
        points={[
          [0, 1],
          [10.5, 1],
        ]}
      />
      <Blueprint.Path
        points={[
          [0, 1.6],
          [10.5, 1.6],
          [10.5, 1],
        ]}
      />
      <Blueprint.Path points={lattice([2, 1], [10.5, 1], [0, 0.6], 12)} ink="ghost" />
      <Blueprint.Path
        points={[
          [1, 0.5],
          [1.5, -0.1],
          [2, 0.5],
        ]}
      />
      <Blueprint.Path
        points={[
          [1.5, -0.1],
          [7.5, 1],
        ]}
        ink="ghost"
      />
      <Blueprint.Shape x={0} y={1.6} width={0.9} height={0.8} hatched />
      <Blueprint.Shape x={trolley - 0.3} y={1.6} width={0.6} height={0.3} />
      <Blueprint.Line from={[trolley, 1.9]} to={[trolley, hook - 0.5]} />
      <Blueprint.Path
        points={[
          [trolley - 0.8, hook],
          [trolley, hook - 0.5],
          [trolley + 0.8, hook],
        ]}
      />

      {/* What is to be built, before it is. */}
      <Blueprint.Layer shown={planned && !done}>
        <Blueprint.Shape x={site - 1} y={5} width={2} height={3} ink="ghost" />
      </Blueprint.Layer>
      {Array.from({ length: floors }, (_, level) => {
        const set = level < built
        const top = 7 - level

        return (
          <Blueprint.Layer key={level} shown={set}>
            <Blueprint.Shape
              x={site - 1}
              y={top}
              width={2}
              height={1}
              points={level === built - 1}
            />
            <Blueprint.Shape x={site - 0.6} y={top + 0.25} width={0.4} height={0.5} />
            <Blueprint.Shape x={site + 0.2} y={top + 0.25} width={0.4} height={0.5} />
            {/* The height of each floor, noted as an architect notes levels. */}
            <Blueprint.Line from={[site + 1, top]} to={[set ? 11 : site + 1, top]} ink="ghost" />
            <Blueprint.Label at={[11.7, top]}>{`+${String((level + 1) * 3)}.00`}</Blueprint.Label>
          </Blueprint.Layer>
        )
      })}
      <Blueprint.Layer shown={done} delay={300}>
        <Blueprint.Path
          points={[
            [site - 1.25, 5],
            [site, 4.1],
            [site + 1.25, 5],
          ]}
        />
      </Blueprint.Layer>
      <Blueprint.Layer shown={planned && !done && move < 3}>
        <Blueprint.Shape x={trolley - 1} y={hook} width={2} height={1} points />
      </Blueprint.Layer>
    </Sheet>
  )
}
