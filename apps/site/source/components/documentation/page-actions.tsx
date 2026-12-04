'use client'

import {
  Button,
  Check,
  ChevronDown,
  ControlGroup,
  Copy,
  DropdownMenu,
  FileText,
  MorphIcon,
} from '@rayscale/frontier'
import { type ReactElement, useState } from 'react'

import { sitePath } from '#/site-path.js'

import { brandIconPaths } from './brand-icons.js'

export interface TPageActionsProps {
  /** The page as Markdown, which is what gets copied. */
  markdown: string
  /** Where the Markdown is served, inside the site. */
  path: string
  /** The whole address of the Markdown, which an assistant can open. */
  url: string
}

function Brand({ d }: { d: string }): ReactElement {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d={d} />
    </svg>
  )
}

/** Takes the page elsewhere: to the clipboard, to plain Markdown, or to an assistant. */
export function PageActions({ markdown, path, url }: TPageActionsProps): ReactElement {
  const [copied, setCopied] = useState(false)
  const prompt = encodeURIComponent(`Read ${url} so I can ask you questions about it.`)
  const open = (address: string): void => {
    window.open(address, '_blank', 'noopener,noreferrer')
  }

  return (
    <ControlGroup aria-label="Page actions">
      <Button
        size="small"
        variant="outline"
        onClick={() => {
          navigator.clipboard
            .writeText(markdown)
            .then(() => {
              setCopied(true)
              setTimeout(() => {
                setCopied(false)
              }, 2000)
            })
            .catch(() => undefined)
        }}
      >
        <MorphIcon icon={copied ? Check : Copy} />
        {copied ? 'Copied' : 'Copy page'}
      </Button>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          <Button size="small" variant="outline" aria-label="More page actions">
            <ChevronDown />
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item
            onClick={() => {
              open(sitePath(path))
            }}
          >
            <FileText />
            View as Markdown
          </DropdownMenu.Item>
          <DropdownMenu.Item
            onClick={() => {
              open(`https://chatgpt.com/?q=${prompt}`)
            }}
          >
            <Brand d={brandIconPaths.codex} />
            Open in ChatGPT
          </DropdownMenu.Item>
          <DropdownMenu.Item
            onClick={() => {
              open(`https://claude.ai/new?q=${prompt}`)
            }}
          >
            <Brand d={brandIconPaths.claude} />
            Open in Claude
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </ControlGroup>
  )
}
