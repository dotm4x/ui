import type { ComponentPropsWithoutRef } from 'react'

import type { BackdropOptions } from '../../internal/primitives/backdrop/types.js'

/** Props for {@link HexagonBackground}. */
export type HexagonBackgroundProps = ComponentPropsWithoutRef<'div'> &
  BackdropOptions & {
    /**
     * How far each corner is from the middle of its hexagon, in pixels.
     * @default 28
     */
    size?: number | undefined
  }
