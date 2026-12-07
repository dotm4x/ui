import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import { forwardRef } from 'react'

import type { TabsTriggerProps } from '../types.js'

import { useRoundTrigger } from './use-round-trigger.js'

export const TabsTrigger = forwardRef<HTMLElement, TabsTriggerProps>(function TabsTrigger(
  { children, className, type = 'button', ...props },
  ref,
) {
  const { labelRef, round } = useRoundTrigger(children)

  return (
    <BaseTabs.Tab
      data-icon-press=""
      {...props}
      ref={ref}
      type={type}
      data-selector-value={props.value}
      data-selector-item
      data-round={round || undefined}
      className={['frontier-tabs__trigger', className].filter(Boolean).join(' ')}
    >
      <span ref={labelRef} className="frontier-tabs__trigger-label">
        {children}
      </span>
    </BaseTabs.Tab>
  )
})
