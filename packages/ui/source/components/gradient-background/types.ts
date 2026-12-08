import type { ComponentPropsWithoutRef } from 'react'

import type { BackdropOptions } from '../../internal/primitives/backdrop/types.js'

/** Props for {@link GradientBackground}. It takes up to three `colors`. */
export type GradientBackgroundProps = ComponentPropsWithoutRef<'div'> &
  Pick<BackdropOptions, 'colors' | 'speed'>
