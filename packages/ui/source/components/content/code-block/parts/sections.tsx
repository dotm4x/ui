'use client'

import { type ElementType, forwardRef, type ReactElement } from 'react'

import { CopyButton } from '../../../actions/copy-button/copy-button.js'
import { classNames } from '../../../internal/helpers/class-names.js'
import type {
  CodeBlockActionsProps,
  CodeBlockContentProps,
  CodeBlockCopyButtonProps,
  CodeBlockFooterProps,
  CodeBlockHeaderProps,
  CodeBlockLineProps,
  CodeBlockProps,
  CodeBlockTitleProps,
} from '../types.js'

export const CodeBlockRoot = forwardRef<HTMLDivElement, CodeBlockProps>(function CodeBlockRoot(
  { children, className, size = 'medium', variant = 'default', ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={classNames(
        'm4x-code-block',
        variant !== 'default' && `m4x-code-block--${variant}`,
        size !== 'medium' && `m4x-code-block--${size}`,
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
})

export const CodeBlockHeader = forwardRef<HTMLDivElement, CodeBlockHeaderProps>(
  function CodeBlockHeader({ children, className, ...props }, ref) {
    return (
      <div ref={ref} className={classNames('m4x-code-block__header', className)} {...props}>
        {children}
      </div>
    )
  },
)

export const CodeBlockTitle = forwardRef<HTMLElement, CodeBlockTitleProps>(function CodeBlockTitle(
  { as: Element = 'div', children, className, ...props },
  ref,
) {
  const Component = Element as ElementType

  return (
    <Component ref={ref} className={classNames('m4x-code-block__title', className)} {...props}>
      {children}
    </Component>
  )
})

export const CodeBlockActions = forwardRef<HTMLDivElement, CodeBlockActionsProps>(
  function CodeBlockActions({ children, className, ...props }, ref) {
    return (
      <div ref={ref} className={classNames('m4x-code-block__actions', className)} {...props}>
        {children}
      </div>
    )
  },
)

/** A compact, icon-only copy action sized for a code block. */
export function CodeBlockCopyButton({
  showLabel = false,
  size = 'small',
  variant = 'ghost',
  ...props
}: CodeBlockCopyButtonProps): ReactElement {
  return <CopyButton showLabel={showLabel} size={size} variant={variant} {...props} />
}

export const CodeBlockContent = forwardRef<HTMLPreElement, CodeBlockContentProps>(
  function CodeBlockContent(
    {
      children,
      className,
      lineNumbers = false,
      startLine = 1,
      tabIndex = 0,
      wrap = false,
      ...props
    },
    ref,
  ) {
    const lines = typeof children === 'string' ? children.replace(/\n$/, '').split('\n') : null

    return (
      <pre
        {...props}
        ref={ref}
        dir="ltr"
        tabIndex={tabIndex}
        className={classNames('m4x-code-block__pre', className)}
      >
        <code className={classNames('m4x-code-block__code', wrap && 'm4x-code-block__code--wrap')}>
          {lines
            ? lines.map((line, index) => (
                <span className="m4x-code-block__line" key={index}>
                  {lineNumbers ? (
                    <span aria-hidden="true" className="m4x-code-block__line-number">
                      {startLine + index}
                    </span>
                  ) : null}
                  <span className="m4x-code-block__line-content">{line}</span>
                </span>
              ))
            : children}
        </code>
      </pre>
    )
  },
)

export const CodeBlockLine = forwardRef<HTMLSpanElement, CodeBlockLineProps>(function CodeBlockLine(
  { children, className, variant = 'default', ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      data-variant={variant !== 'default' ? variant : undefined}
      className={classNames('m4x-code-block__line', className)}
      {...props}
    >
      <span className="m4x-code-block__line-content">{children}</span>
    </span>
  )
})

export const CodeBlockFooter = forwardRef<HTMLDivElement, CodeBlockFooterProps>(
  function CodeBlockFooter({ children, className, ...props }, ref) {
    return (
      <div ref={ref} className={classNames('m4x-code-block__footer', className)} {...props}>
        {children}
      </div>
    )
  },
)
