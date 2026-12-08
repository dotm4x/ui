import type { ComponentPropsWithoutRef } from 'react'

import type { BackdropOptions } from '../../internal/primitives/backdrop/types.js'

/** Props for {@link GlyphBackground}. */
export type GlyphBackgroundProps = ComponentPropsWithoutRef<'div'> &
  BackdropOptions & {
    /**
     * The characters the field is made of.
     * @default letters and digits
     */
    characters?: string | undefined
    /**
     * Their size, in pixels.
     * @default 14
     */
    fontSize?: number | undefined
  }
