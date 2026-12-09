import { forwardRef, type ReactNode } from 'react'

import { Blueprint, unit } from '../blueprint.js'
import type { BlueprintPlace, DrawingProps } from '../types.js'

type SheetProps = Omit<DrawingProps, 'animate' | 'title'> & {
  children: ReactNode
  /** The code of the state, in the corner where a drawing has its title. */
  code?: string | undefined
  /** Whether what is drawn stands on something. */
  ground?: boolean | undefined
  /** Where on the paper the subject starts, so it sits in the middle. */
  shift?: BlueprintPlace | undefined
}

/**
 * The paper every ready drawing shares, so they all have one scale, the same marks, and their code
 * in the same corner.
 */
export const Sheet = forwardRef<SVGSVGElement, SheetProps>(function Sheet(
  { code, ground = false, shift = [0, 0], children, ...props },
  ref,
) {
  return (
    <Blueprint {...props} ref={ref} width={12} height={8} title={code}>
      <Blueprint.Cross at={[-0.75, -0.75]} />
      <Blueprint.Cross at={[12.75, -0.75]} />
      <Blueprint.Cross at={[-0.75, 8.75]} />
      {ground && (
        <>
          <Blueprint.Line from={[-0.5, 8]} to={[12.5, 8]} />
          <Blueprint.Path
            points={[
              [-0.5, 8],
              [12.5, 8],
              [12.5, 8.3],
              [-0.5, 8.3],
            ]}
            ink="ghost"
            hatched
          />
        </>
      )}
      <g transform={`translate(${String(shift[0] * unit)} ${String(shift[1] * unit)})`}>
        {children}
      </g>
    </Blueprint>
  )
})

/** Places along an arc, clockwise in degrees from three o'clock. */
export function arc(
  x: number,
  y: number,
  radius: number,
  from: number,
  to: number,
  steps = 12,
): BlueprintPlace[] {
  return Array.from({ length: steps + 1 }, (_, index) => {
    const angle = ((from + ((to - from) * index) / steps) * Math.PI) / 180

    return [x + Math.cos(angle) * radius, y + Math.sin(angle) * radius] as const
  })
}
