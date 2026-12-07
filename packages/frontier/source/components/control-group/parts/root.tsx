import { forwardRef } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { controlGroupOrientationContext } from '../context.js'
import type { ControlGroupProps } from '../types.js'

export const ControlGroupRoot = forwardRef<HTMLDivElement, ControlGroupProps>(
  function ControlGroupRoot({ orientation = 'horizontal', className, ...props }, ref) {
    return (
      <controlGroupOrientationContext.Provider value={orientation}>
        <div
          {...props}
          ref={ref}
          role="group"
          data-orientation={orientation}
          className={classNames('frontier-control-group', className)}
        />
      </controlGroupOrientationContext.Provider>
    )
  },
)
