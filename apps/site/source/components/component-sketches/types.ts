import type { ReactElement } from 'react'

/** The sketch of each component, by the name of its folder. */
export interface Sketches {
  [component: string]: (() => ReactElement) | undefined
}
