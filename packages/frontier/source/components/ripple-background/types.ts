import type { ComponentPropsWithoutRef } from 'react'

import type { BackdropOptions } from '../../internal/primitives/backdrop/types.js'

/** Props for {@link RippleBackground}. */
export type RippleBackgroundProps = ComponentPropsWithoutRef<'div'> & BackdropOptions
