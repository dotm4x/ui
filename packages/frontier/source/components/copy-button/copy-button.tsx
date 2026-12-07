'use client'

import { type ReactElement, useEffect, useRef, useState } from 'react'

import { Check, Copy, MorphIcon } from '../../icons/index.js'
import { copyToClipboard } from '../../internal/helpers/clipboard.js'
import { useMessages } from '../../internal/i18n/messages.js'
import { Button } from '../button/button.js'

import { messages } from './messages.js'
import type { CopyButtonProps } from './types.js'

import './copy-button.css'
import '../../internal/styles/visually-hidden.css'

/** Copies text to the clipboard and confirms the action in place. */
export function CopyButton({
  value,
  label: labelProp,
  copiedLabel: copiedLabelProp,
  timeout = 1600,
  showLabel = true,
  icon,
  copiedIcon,
  onCopy,
  onError,
  type = 'button',
  variant = 'ghost',
  size = 'small',
  ...props
}: CopyButtonProps): ReactElement {
  const text = useMessages(messages)
  const label = labelProp ?? text.copy
  const copiedLabel = copiedLabelProp ?? text.copied

  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(
    () => () => {
      clearTimeout(timer.current)
    },
    [],
  )

  async function handleClick() {
    try {
      await copyToClipboard(value)
      setCopied(true)
      onCopy?.(value)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => {
        setCopied(false)
      }, timeout)
    } catch (error) {
      setCopied(false)
      onError?.(error)
    }
  }

  let accessibleLabel: string | undefined

  if (!showLabel) {
    accessibleLabel = copied ? copiedLabel : label
  }

  // Icons of the caller are swapped as they are; the built-in pair turns one into the other.
  const swapped = copied ? (copiedIcon ?? <Check animate />) : (icon ?? <Copy />)

  return (
    <>
      <Button
        {...props}
        aria-label={accessibleLabel}
        data-copied={copied ? '' : undefined}
        onClick={() => {
          handleClick().catch(() => undefined)
        }}
        size={size}
        type={type}
        variant={variant}
      >
        {icon === undefined && copiedIcon === undefined ? (
          <MorphIcon icon={copied ? Check : Copy} />
        ) : (
          swapped
        )}
        {showLabel ? <span>{copied ? copiedLabel : label}</span> : null}
      </Button>
      <span
        aria-atomic="true"
        aria-live="polite"
        className="frontier-copy-button__sr-only frontier-visually-hidden"
      >
        {copied ? copiedLabel : ''}
      </span>
    </>
  )
}

export type { CopyButtonProps } from './types.js'
