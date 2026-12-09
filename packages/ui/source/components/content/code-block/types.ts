import type { HTMLAttributes, ReactNode } from 'react'

import type { CopyButtonProps } from '../../actions/copy-button/types.js'
import type {
  TabsContentProps,
  TabsListProps,
  TabsProps,
  TabsTriggerProps,
} from '../../navigation/tabs/index.js'

/** Tone of the code block. */
export type CodeBlockVariant = 'default' | 'danger'

/** Density of the code block. */
export type CodeBlockSize = 'small' | 'medium' | 'large'

/** Meaning of a single code line. */
export type CodeBlockLineVariant = 'default' | 'added' | 'removed' | 'highlighted'

export type CodeBlockProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Tone of the block. Defaults to `default`.
   * @default `'default'`
   */
  variant?: CodeBlockVariant | undefined
  /**
   * Density of the block. Defaults to `default`.
   * @default `'medium'`
   */
  size?: CodeBlockSize | undefined
}

export type CodeBlockHeaderProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Content of `CodeBlock.Header`.
   */
  children?: ReactNode | undefined
}

export type CodeBlockTitleProps = HTMLAttributes<HTMLElement> & {
  /**
   * Element to render. Defaults to a `div`.
   * @default `'div'`
   */
  as?: 'div' | 'span' | 'p' | 'h2' | 'h3' | 'h4' | undefined
  /**
   * Content of `CodeBlock.Title`.
   */
  children?: ReactNode | undefined
}

export type CodeBlockActionsProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Content of `CodeBlock.Actions`.
   */
  children?: ReactNode | undefined
}

export type CodeBlockCopyButtonProps = CopyButtonProps

export type CodeBlockContentProps = Omit<HTMLAttributes<HTMLPreElement>, 'children'> & {
  /** A code string or a list of `CodeBlock.Line` elements. */
  children: ReactNode | string
  /**
   * Wraps long lines instead of scrolling.
   * @default `false`
   */
  wrap?: boolean | undefined
  /**
   * Numbers each line when `children` is a string.
   * @default `false`
   */
  lineNumbers?: boolean | undefined
  /**
   * Number of the first line. Defaults to `1`.
   * @default `1`
   */
  startLine?: number | undefined
  /**
   * Makes the content focusable for keyboard scrolling. Defaults to `0`.
   * @default `0`
   */
  tabIndex?: number | undefined
}

export type CodeBlockLineProps = HTMLAttributes<HTMLSpanElement> & {
  /**
   * Meaning of the line. Defaults to `default`.
   * @default `'default'`
   */
  variant?: CodeBlockLineVariant | undefined
  /**
   * Content of `CodeBlock.Line`.
   */
  children?: ReactNode | undefined
}

export type CodeBlockFooterProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Content of `CodeBlock.Footer`.
   */
  children?: ReactNode | undefined
}

/** Props of `CodeBlock.Tabs`: the selection of tabs that choose what the block shows. */
export type CodeBlockTabsProps = TabsProps

/** Props of `CodeBlock.TabList`: the tabs, which go in the header. */
export type CodeBlockTabListProps = TabsListProps

/** Props of `CodeBlock.Tab`: one tab, named by its `value`. */
export type CodeBlockTabProps = TabsTriggerProps

/** Props of `CodeBlock.Panel`: the code of one tab. Only this part moves when the tab changes. */
export type CodeBlockPanelProps = TabsContentProps
