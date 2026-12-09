import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'
import { forwardRef } from 'react'

import type { CollapsibleContentProps } from '../types.js'

import '../../../internal/styles/disclosure.css'

export const CollapsibleContent = forwardRef<HTMLDivElement, CollapsibleContentProps>(
  function CollapsibleContent({ className, children, ...props }, ref) {
    const classes = ['m4x-collapsible__content-inner', 'm4x-disclosure-content', className]
      .filter(Boolean)
      .join(' ')

    return (
      <BaseCollapsible.Panel className="m4x-collapsible__content m4x-disclosure-panel" keepMounted>
        <div {...props} ref={ref} className={classes}>
          {children}
        </div>
      </BaseCollapsible.Panel>
    )
  },
)
