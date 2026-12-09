'use client'

import {
  Button,
  Dice,
  RotateCcw,
  ScrollArea,
  Select,
  Separator,
  Tooltip,
  TooltipGroup,
} from '@dotm4x/ui'
import { presets, shuffled } from '@dotm4x/ui-themes/options'
import { emptyTheme, type Theme } from '@dotm4x/ui-themes/theme'
import type { ReactElement } from 'react'

import type { Token } from '#/components/token-reference/tokens.ts'

import { ContrastBadge } from './contrast-badge.tsx'
import { Panel } from './panel.tsx'

/** Everything about the theme, apart from the code: a preset, a shuffle, and every variable. */
export function Inspector({
  computed,
  mode,
  theme,
  tokens,
  valueOf,
  onChange,
  onPreview,
  onSet,
}: {
  computed: { [token: string]: string }
  mode: 'dark' | 'light'
  theme: Theme
  tokens: readonly Token[]
  valueOf: (token: string) => string
  onChange: (theme: Theme) => void
  onPreview: (values: { [token: string]: string }) => void
  onSet: (token: string, value: string | undefined) => void
}): ReactElement {
  return (
    <div className="playground__inspector">
      <div className="playground__tools">
        <Select
          value={presets.some((preset) => preset.name === theme.name) ? theme.name : null}
          onValueChange={(name) => {
            const preset = presets.find((item) => item.name === name)

            if (preset) {
              onChange(preset)
            }
          }}
        >
          <Select.Trigger aria-label="Preset">
            <Select.Value>{(value: string | null) => value ?? theme.name}</Select.Value>
            <Select.Icon />
          </Select.Trigger>
          <Select.Content>
            <Select.List>
              {presets.map((preset) => (
                <Select.Item key={preset.name} value={preset.name}>
                  {preset.name}
                </Select.Item>
              ))}
            </Select.List>
          </Select.Content>
        </Select>
        <TooltipGroup>
          <Tooltip content="Shuffle the theme">
            <Button
              aria-label="Shuffle the theme"
              size="icon"
              variant="ghost"
              onClick={() => {
                onChange(shuffled(theme.name, Math.random))
              }}
            >
              <Dice />
            </Button>
          </Tooltip>
          <Tooltip content="Start the theme over">
            <Button
              aria-label="Start the theme over"
              size="icon"
              variant="ghost"
              onClick={() => {
                onChange(emptyTheme)
              }}
            >
              <RotateCcw />
            </Button>
          </Tooltip>
        </TooltipGroup>
        <ContrastBadge computed={computed} />
      </div>
      <Separator decorative />
      <ScrollArea className="playground__panel" scrollbar="vertical">
        <div className="theme-editor__panel-body">
          <Panel
            mode={mode}
            theme={theme}
            tokens={tokens}
            valueOf={valueOf}
            onChange={onChange}
            onPreview={onPreview}
            onSet={onSet}
          />
        </div>
      </ScrollArea>
    </div>
  )
}
