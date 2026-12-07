import { type SyntheticEvent, useState } from 'react'

/**
 * How far each side moves on hover and press, in pixels: a percentage would make wide buttons spill
 * over their neighbors.
 */
const pixels = 1

interface TScale {
  scaleX: number
  scaleY: number
}

/** The default hover and press scales, worked out from the size of the button as it is reached. */
export function useGrowMotion(): {
  hover: TScale
  tap: TScale
  measure: (event: SyntheticEvent<HTMLElement>) => void
} {
  const [size, setSize] = useState({ width: 0, height: 0 })

  const measure = ({ currentTarget }: SyntheticEvent<HTMLElement>) => {
    const { offsetWidth: width, offsetHeight: height } = currentTarget

    if (width !== size.width || height !== size.height) {
      setSize({ width, height })
    }
  }

  const grow = (direction: 1 | -1): TScale => {
    const scale = (length: number) => (length > 0 ? 1 + (direction * 2 * pixels) / length : 1)

    return { scaleX: scale(size.width), scaleY: scale(size.height) }
  }

  return { hover: grow(1), tap: grow(-1), measure }
}
