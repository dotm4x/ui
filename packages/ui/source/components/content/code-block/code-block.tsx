'use client'

import type { ForwardRefExoticComponent, RefAttributes } from 'react'

import {
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockRoot,
  CodeBlockTitle,
} from './parts/sections.js'
import { CodeBlockPanel, CodeBlockTab, CodeBlockTabList, CodeBlockTabs } from './parts/tabs.js'
import type { CodeBlockProps } from './types.js'

import './code-block.css'

export type {
  CodeBlockActionsProps,
  CodeBlockContentProps,
  CodeBlockCopyButtonProps,
  CodeBlockFooterProps,
  CodeBlockHeaderProps,
  CodeBlockLineProps,
  CodeBlockLineVariant,
  CodeBlockPanelProps,
  CodeBlockProps,
  CodeBlockSize,
  CodeBlockTabListProps,
  CodeBlockTabProps,
  CodeBlockTabsProps,
  CodeBlockTitleProps,
  CodeBlockVariant,
} from './types.js'

export interface CodeBlockComponent extends ForwardRefExoticComponent<
  CodeBlockProps & RefAttributes<HTMLDivElement>
> {
  /** Renders a row above the content for a title and actions. */
  Header: typeof CodeBlockHeader
  /** Renders a filename, language, or label. Truncates when needed. */
  Title: typeof CodeBlockTitle
  /** Holds actions at the end of the header, or floats them when direct. */
  Actions: typeof CodeBlockActions
  /** Copies the supplied value with a compact icon button. */
  CopyButton: typeof CodeBlockCopyButton
  /** Renders the focusable, scrollable code surface. */
  Content: typeof CodeBlockContent
  /** Renders one line with an optional diff or highlight meaning. */
  Line: typeof CodeBlockLine
  /** Renders a slot below the content, such as a Show more action. */
  Footer: typeof CodeBlockFooter
  /** Holds the tabs, the header, and the panels of a block with more than one code. */
  Tabs: typeof CodeBlockTabs
  /** Holds the tabs in the header, in place of a title. */
  TabList: typeof CodeBlockTabList
  /** One tab of the list, named by its `value`. */
  Tab: typeof CodeBlockTab
  /** Holds the code of one tab, and is the only part that moves when the tab changes. */
  Panel: typeof CodeBlockPanel
}

/**
 * Displays code, terminal output, and diffs with an optional header, line
 * numbers, copy action, and line states. Syntax highlighting is available
 * through `useHighlightedCode` from the same entry point.
 */
export const CodeBlock: CodeBlockComponent = Object.assign(CodeBlockRoot, {
  Actions: CodeBlockActions,
  Content: CodeBlockContent,
  CopyButton: CodeBlockCopyButton,
  Footer: CodeBlockFooter,
  Header: CodeBlockHeader,
  Line: CodeBlockLine,
  Panel: CodeBlockPanel,
  Tab: CodeBlockTab,
  TabList: CodeBlockTabList,
  Tabs: CodeBlockTabs,
  Title: CodeBlockTitle,
})
