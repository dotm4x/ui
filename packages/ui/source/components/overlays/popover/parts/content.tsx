import { Popover as BasePopover } from '@base-ui/react/popover'
import { forwardRef } from 'react'

import { Button } from '../../../actions/button/button.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import { FloatingPopup } from '../../../internal/primitives/floating-popup/floating-popup.js'
import type { PopoverCloseProps, PopoverContentProps } from '../types.js'

export const PopoverContent = forwardRef<HTMLDivElement, PopoverContentProps>(
  function PopoverContent(
    {
      side = 'bottom',
      align = 'center',
      sideOffset = 8,
      alignOffset = 0,
      className,
      children,
      ...props
    },
    ref,
  ) {
    return (
      <FloatingPopup
        Portal={BasePopover.Portal}
        Positioner={BasePopover.Positioner}
        Popup={BasePopover.Popup}
        placement={{ side, align, sideOffset, alignOffset }}
        popupProps={{
          ...props,
          ref,
          className: classNames('m4x-popover', 'm4x-floating-surface', className),
          children,
        }}
      />
    )
  },
)

export const PopoverClose = forwardRef<HTMLButtonElement, PopoverCloseProps>(
  function PopoverClose(props, ref) {
    return (
      <BasePopover.Close ref={ref} render={<Button variant="outline" {...props} type="button" />} />
    )
  },
)
