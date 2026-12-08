import { createContext, useContext } from 'react'

import type { CarouselOrientation } from './types.js'

export interface CarouselContextValue {
  readonly nextAvailable: boolean
  readonly previousAvailable: boolean
  readonly orientation: CarouselOrientation
  readonly scrollNext: () => void
  readonly scrollPrev: () => void
  readonly scrollTo: (index: number) => void
  readonly selectedIndex: number
  readonly snapCount: number
  readonly viewportRef: (node: HTMLElement | null) => void
}

export const carouselContext = createContext<CarouselContextValue | null>(null)

export function useCarousel(): CarouselContextValue {
  const context = useContext(carouselContext)

  if (!context) {
    throw new Error('Carousel parts must be rendered inside Carousel.')
  }

  return context
}
