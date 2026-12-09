'use client'

import { forwardRef } from 'react'

import { classNames } from '../../../internal/helpers/class-names.js'
import { Tabs } from '../../../navigation/tabs/index.js'
import type {
  CodeBlockPanelProps,
  CodeBlockTabListProps,
  CodeBlockTabProps,
  CodeBlockTabsProps,
} from '../types.js'

export const CodeBlockTabs = forwardRef<HTMLDivElement, CodeBlockTabsProps>(function CodeBlockTabs(
  { className, ...props },
  ref,
) {
  return <Tabs ref={ref} className={classNames('m4x-code-block__tabs', className)} {...props} />
})

export const CodeBlockTabList = forwardRef<HTMLDivElement, CodeBlockTabListProps>(
  function CodeBlockTabList({ className, ...props }, ref) {
    return (
      <Tabs.List
        ref={ref}
        className={classNames('m4x-code-block__tab-list', className)}
        {...props}
      />
    )
  },
)

export const CodeBlockTab = forwardRef<HTMLButtonElement, CodeBlockTabProps>(function CodeBlockTab(
  { className, ...props },
  ref,
) {
  return (
    <Tabs.Trigger ref={ref} className={classNames('m4x-code-block__tab', className)} {...props} />
  )
})

export const CodeBlockPanel = forwardRef<HTMLDivElement, CodeBlockPanelProps>(
  function CodeBlockPanel({ className, ...props }, ref) {
    return (
      <Tabs.Content
        ref={ref}
        className={classNames('m4x-code-block__panel', className)}
        {...props}
      />
    )
  },
)
