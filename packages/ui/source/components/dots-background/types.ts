import type { ComponentPropsWithoutRef } from 'react'

import type { BackdropOptions } from '../../internal/primitives/backdrop/types.js'

/**
 * Props for {@link DotsBackground}. Of the `colors`, the first is the dots at rest and the second
 * the ones under the pointer.
 */
export type DotsBackgroundProps = ComponentPropsWithoutRef<'div'> &
  Pick<BackdropOptions, 'colors' | 'interactive'>
