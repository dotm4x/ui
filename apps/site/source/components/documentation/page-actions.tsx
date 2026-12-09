'use client'

import {
  ArrowLeft,
  ArrowRight,
  Button,
  Check,
  ChevronDown,
  Claude,
  Codex,
  ControlGroup,
  Copy,
  DropdownMenu,
  FileText,
  MorphIcon,
} from '@dotm4x/ui'
import { type ReactElement, useState } from 'react'

import { sitePath } from '#/site-path.ts'

import './page-actions.css'

export interface PageActionsProps {
  /** The page as Markdown, which is what gets copied. */
  markdown: string
  /** Where the Markdown is served, inside the site. */
  path: string
  /** The whole address of the Markdown, which an assistant can open. */
  url: string
  /** The pages before and after this one, for the arrows. */
  previous?: { label: string; href: string } | undefined
  next?: { label: string; href: string } | undefined
}

/** Takes the page elsewhere: to the clipboard, to plain Markdown, or to an assistant. */
export function PageActions({
  markdown,
  path,
  url,
  previous,
  next,
}: PageActionsProps): ReactElement {
  const [copied, setCopied] = useState(false)
  const prompt = encodeURIComponent(`Read ${url} so I can ask you questions about it.`)
  const open = (address: string): void => {
    window.open(address, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="page-actions">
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
        <DropdownMenu>
          <DropdownMenu.Trigger>
            <Button size="icon-small" variant="outline" aria-label="More page actions">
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
              <Codex />
              Open in ChatGPT
            </DropdownMenu.Item>
            <DropdownMenu.Item
              onClick={() => {
                open(`https://claude.ai/new?q=${prompt}`)
              }}
            >
              <Claude />
              Open in Claude
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>
      </ControlGroup>
      {previous && (
        <Button
          render={<a href={sitePath(previous.href)} />}
          size="icon-small"
          variant="outline"
          aria-label={`Previous page: ${previous.label}`}
        >
          <ArrowLeft />
        </Button>
      )}
      {next && (
        <Button
          render={<a href={sitePath(next.href)} />}
          size="icon-small"
          variant="outline"
          aria-label={`Next page: ${next.label}`}
        >
          <ArrowRight />
        </Button>
      )}
    </div>
  )
}
