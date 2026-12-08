import type { ComponentPropsWithoutRef } from 'react'

import type { BackdropOptions } from '../../internal/primitives/backdrop/types.js'

/** Props for {@link ConfettiBackground}. */
export type ConfettiBackgroundProps = ComponentPropsWithoutRef<'div'> &
  BackdropOptions & {
    /**
     * How many things are drawn.
     * @default by the room there is
     */
    count?: number | undefined
  }
