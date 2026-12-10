import { Accordion as BaseAccordion } from '@base-ui/react/accordion'
import type { ReactElement } from 'react'

import { ChevronDown } from '../../../../icons/index.js'
import type { AccordionItemProps } from '../types.js'

import '../../../internal/styles/disclosure.css'

export function AccordionItem({
  children,
  className,
  disabled = false,
  title,
  value,
}: AccordionItemProps): ReactElement {
  const classes = ['m4x-accordion__item', className].filter(Boolean).join(' ')

  return (
    <BaseAccordion.Item className={classes} disabled={disabled} value={value}>
      <BaseAccordion.Header className="m4x-accordion__heading">
        <BaseAccordion.Trigger
          className="m4x-accordion__trigger"
          data-accordion-trigger
          // The chevron says open or closed; moving as the pointer passes only distracts.
        >
          <span className="m4x-accordion__title">{title}</span>
          <ChevronDown className="m4x-accordion__chevron" aria-hidden="true" />
        </BaseAccordion.Trigger>
      </BaseAccordion.Header>
      <BaseAccordion.Panel
        className="m4x-accordion__panel m4x-disclosure-panel"
        role="group"
        keepMounted
      >
        <div className="m4x-accordion__content m4x-disclosure-content">
          <div className="m4x-accordion__content-inner">{children}</div>
        </div>
      </BaseAccordion.Panel>
    </BaseAccordion.Item>
  )
}
