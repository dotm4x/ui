import { forwardRef } from 'react'

import { classNames } from '../../internal/helpers/class-names.js'
import { AutoSize } from '../../internal/primitives/auto-size/auto-size.js'

import type { AutoHeightProps } from './types.js'

export type { AutoHeightProps } from './types.js'

/** A box whose height follows its content smoothly. */
export const AutoHeight = forwardRef<HTMLDivElement, AutoHeightProps>(function AutoHeight(
  { children, className, ...props },
  ref,
) {
  return (
    <div {...props} ref={ref} className={classNames('frontier-auto-height', className)}>
      <AutoSize axis="vertical">{children}</AutoSize>
    </div>
  )
})
