import { Popover as BasePopover } from '@base-ui/react/popover'
import type { ReactElement } from 'react'

import { triggerElement } from '../../../internal/helpers/trigger-element.js'
import type { PopoverProps, PopoverTriggerProps } from '../types.js'

export function PopoverRoot({
  open,
  defaultOpen = false,
  onOpenChange,
  children,
}: PopoverProps): ReactElement {
  return (
    <BasePopover.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(nextOpen) => onOpenChange?.(nextOpen)}
    >
      {children}
    </BasePopover.Root>
  )
}

export function PopoverTrigger(props: PopoverTriggerProps): ReactElement {
  return <BasePopover.Trigger render={triggerElement(props)} />
}
