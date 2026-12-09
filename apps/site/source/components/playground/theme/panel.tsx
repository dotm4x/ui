'use client'

import {
  Button,
  ChoiceGrid,
  ColorPanel,
  Input,
  Plus,
  Popover,
  Search,
  SegmentedControl,
  Tabs,
} from '@dotm4x/ui'
import {
  accents,
  answerOf,
  type Choice,
  corners,
  customAccent,
  density,
  motion,
  shadows,
  withAccent,
  withAnswer,
} from '@dotm4x/ui-themes/options'
import type { Mode, Theme } from '@dotm4x/ui-themes/theme'
import { type ReactElement, type ReactNode, useState } from 'react'

import type { Token } from '#/components/token-reference/tokens.ts'

import { FontPicker } from './font-picker.tsx'
import { LiveColorPicker } from './live-color-picker.tsx'
import { groupTokens, searchTokens } from './token-groups.ts'
import { Variables } from './variables.tsx'

function Section({ title, children }: { title: string; children: ReactNode }): ReactElement {
  return (
    <section className="theme-editor__section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

/** The controls of a theme: one search over every variable, or a tab per kind. */
export function Panel({
  theme,
  onChange,
  mode,
  onPreview,
  tokens,
  valueOf,
  onSet,
}: {
  theme: Theme
  onChange: (theme: Theme) => void
  mode: Mode
  onPreview: (values: { [token: string]: string }) => void
  tokens: readonly Token[]
  valueOf: (token: string) => string
  onSet: (token: string, value: string | undefined) => void
}): ReactElement {
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<string | null>('colors')
  const names = tokens.map(({ name }) => name)
  const found = query.trim() ? searchTokens(names, query) : null
  const variables = { mode, theme, valueOf, onChange: onSet, onPreview }
  const primary = theme.light['--m4x-color-primary']
  const accent = accents.find((item) => item.colors.light['--m4x-color-primary'] === primary)?.name

  const segmented = (choice: Choice) => (
    <Section title={choice.label}>
      <SegmentedControl
        aria-label={choice.label}
        size="small"
        value={answerOf(theme, choice) ?? ''}
        onValueChange={(value) => {
          onChange(withAnswer(theme, choice, value))
        }}
      >
        {choice.options
          .map(({ label, value }) => ({ label, value }))
          .map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
      </SegmentedControl>
    </Section>
  )

  return (
    <>
      <Input
        aria-label="Search variables"
        leadingIcon={<Search />}
        placeholder="Search variables"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
        }}
      />
      {found?.length === 0 && <p role="status">No variable matches.</p>}
      {found && found.length > 0 && <Variables {...variables} expanded groups={found} />}
      {/* Kept while searching, so it comes back where it was. */}
      {found === null && (
        <Tabs value={tab} onValueChange={setTab}>
          <Tabs.List aria-label="Controls" className="theme-editor__tabs">
            <Tabs.Trigger value="colors">Colors</Tabs.Trigger>
            <Tabs.Trigger value="typography">Typography</Tabs.Trigger>
            <Tabs.Trigger value="layout">Layout</Tabs.Trigger>
            <Tabs.Trigger value="effects">Effects</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="colors">
            <div className="theme-editor__tab">
              <Section title="Accent">
                <div className="theme-editor__accents">
                  <ColorPanel.Swatches
                    className="theme-editor__swatches"
                    colors={accents.map((item) => item.swatch)}
                    format="hex"
                    getColorLabel={(color) =>
                      accents.find((item) => item.swatch === color)?.name ?? color
                    }
                    label="Accent"
                    // A color of the visitor's own matches no swatch, so none is marked.
                    value={accents.find((item) => item.name === accent)?.swatch ?? '#010203'}
                    onValueChange={(color) => {
                      const chosen = accents.find(
                        (item) => item.swatch.toLowerCase() === color.toLowerCase(),
                      )

                      if (chosen) {
                        onChange(withAccent(theme, chosen.colors))
                      }
                    }}
                  />
                  <Popover>
                    <Popover.Trigger>
                      <Button
                        aria-label="Another color"
                        className="theme-editor__another"
                        size="icon-small"
                        variant="ghost"
                      >
                        <Plus />
                      </Button>
                    </Popover.Trigger>
                    <Popover.Content align="start" aria-label="Another color">
                      <LiveColorPicker
                        value={primary?.startsWith('#') ? primary : '#2563eb'}
                        onPreview={(color) => {
                          onPreview(customAccent(color)[mode])
                        }}
                        onCommit={(color) => {
                          onChange(withAccent(theme, customAccent(color)))
                        }}
                      >
                        <div className="theme-editor__picker">
                          <ColorPanel.Area />
                          <ColorPanel.Slider channel="hue" />
                          <ColorPanel.Input label="Accent color" />
                        </div>
                      </LiveColorPicker>
                    </Popover.Content>
                  </Popover>
                </div>
              </Section>
              <h2 className="theme-editor__all">All variables</h2>
              <Variables {...variables} groups={groupTokens(names, 'colors')} />
            </div>
          </Tabs.Content>
          <Tabs.Content value="typography">
            <div className="theme-editor__tab">
              <FontPicker
                label="Font"
                value={valueOf('--m4x-font-family')}
                onChange={(value) => {
                  onSet('--m4x-font-family', value)
                }}
              />
              <FontPicker
                category="monospace"
                label="Monospace font"
                value={valueOf('--m4x-font-family-mono')}
                onChange={(value) => {
                  onSet('--m4x-font-family-mono', value)
                }}
              />
              <h2 className="theme-editor__all">All variables</h2>
              <Variables {...variables} groups={groupTokens(names, 'typography')} />
            </div>
          </Tabs.Content>
          <Tabs.Content value="layout">
            <div className="theme-editor__tab">
              <Section title={corners.label}>
                <ChoiceGrid
                  aria-label={corners.label}
                  className="theme-editor__choices"
                  minItemWidth="5rem"
                  value={answerOf(theme, corners)}
                  onValueChange={(value) => {
                    onChange(withAnswer(theme, corners, value))
                  }}
                >
                  {corners.options.map((option) => (
                    <ChoiceGrid.Item key={option.value} value={option.value}>
                      <ChoiceGrid.Media>
                        <span
                          aria-hidden="true"
                          className="theme-editor__corner"
                          data-corner={option.value}
                        />
                      </ChoiceGrid.Media>
                      <ChoiceGrid.Title>{option.label}</ChoiceGrid.Title>
                    </ChoiceGrid.Item>
                  ))}
                </ChoiceGrid>
              </Section>
              {segmented(density)}
              <h2 className="theme-editor__all">All variables</h2>
              <Variables {...variables} groups={groupTokens(names, 'layout')} />
            </div>
          </Tabs.Content>
          <Tabs.Content value="effects">
            <div className="theme-editor__tab">
              {segmented(shadows)}
              {segmented(motion)}
              <h2 className="theme-editor__all">All variables</h2>
              <Variables {...variables} groups={groupTokens(names, 'effects')} />
            </div>
          </Tabs.Content>
        </Tabs>
      )}
    </>
  )
}
