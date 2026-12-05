import type { HTMLAttributes, ReactNode } from 'react'

import type { TCopyButtonProps } from '../copy-button/types.js'

/** Tone of the code block. */
export type TCodeBlockVariant = 'default' | 'danger'

/** Density of the code block. */
export type TCodeBlockSize = 'medium' | 'small'

/** Meaning of a single code line. */
export type TCodeBlockLineVariant = 'default' | 'added' | 'removed' | 'highlighted'

export type TCodeBlockProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Tone of the block. Defaults to `default`.
   * @default `'default'`
   */
  variant?: TCodeBlockVariant | undefined
  /**
   * Density of the block. Defaults to `default`.
   * @default `'medium'`
   */
  size?: TCodeBlockSize | undefined
}

export type TCodeBlockHeaderProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Content of `CodeBlock.Header`.
   */
  children?: ReactNode | undefined
}

export type TCodeBlockTitleProps = HTMLAttributes<HTMLElement> & {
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

export type TCodeBlockActionsProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Content of `CodeBlock.Actions`.
   */
  children?: ReactNode | undefined
}

export type TCodeBlockCopyButtonProps = TCopyButtonProps

export type TCodeBlockContentProps = Omit<HTMLAttributes<HTMLPreElement>, 'children'> & {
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

export type TCodeBlockLineProps = HTMLAttributes<HTMLSpanElement> & {
  /**
   * Meaning of the line. Defaults to `default`.
   * @default `'default'`
   */
  variant?: TCodeBlockLineVariant | undefined
  /**
   * Content of `CodeBlock.Line`.
   */
  children?: ReactNode | undefined
}

export type TCodeBlockFooterProps = HTMLAttributes<HTMLDivElement> & {
  /**
   * Content of `CodeBlock.Footer`.
   */
  children?: ReactNode | undefined
}
