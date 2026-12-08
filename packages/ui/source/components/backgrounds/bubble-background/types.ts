import type { ComponentPropsWithoutRef } from 'react'

import type { BackdropOptions } from '../../internal/primitives/backdrop/types.js'

/** Props for {@link BubbleBackground}. */
export type BubbleBackgroundProps = ComponentPropsWithoutRef<'div'> & BackdropOptions
