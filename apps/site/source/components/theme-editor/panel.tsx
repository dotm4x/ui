'use client'

import {
  Button,
  ColorPicker,
  ColorSwatch,
  Plus,
  Popover,
  SegmentedControl,
  Select,
  ToggleGroup,
} from '@rayscale/frontier'
import type { ReactElement, ReactNode } from 'react'

import {
  accents,
  answerOf,
  corners,
  customAccent,
  density,
  motion,
  shadows,
  type TChoice,
  typefaces,
  withAccent,
  withAnswer,
} from './options.js'
import type { TTheme } from './theme.js'

function Section({ title, children }: { title: string; children: ReactNode }): ReactElement {
  return (
    <section className="theme-editor__section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

/** The six decisions that make a theme. */
export function Panel({
  theme,
  onChange,
}: {
  theme: TTheme
  onChange: (theme: TTheme) => void
}): ReactElement {
  const primary = theme.light['--frontier-color-primary']
  const accent = accents.find(
    (item) => item.colors.light['--frontier-color-primary'] === primary,
  )?.name

  const segmented = (choice: TChoice) => (
    <Section title={choice.label}>
      <SegmentedControl
        aria-label={choice.label}
        options={choice.options.map(({ label, value }) => ({ label, value }))}
        size="small"
        value={answerOf(theme, choice) ?? ''}
        onChange={(value) => {
          onChange(withAnswer(theme, choice, value))
        }}
      />
    </Section>
  )

  return (
    <>
      <Section title="Accent">
        <div className="theme-editor__accents">
          <ToggleGroup
            aria-label="Accent"
            className="theme-editor__swatches"
            type="single"
            value={accent ?? null}
            onValueChange={(name) => {
              const chosen = accents.find((item) => item.name === name)

              if (chosen) {
                onChange(withAccent(theme, chosen.colors))
              }
            }}
          >
            {accents.map((item) => (
              <ToggleGroup.Item key={item.name} aria-label={item.name} value={item.name}>
                <ColorSwatch color={item.swatch} label={item.name} size="sm" />
              </ToggleGroup.Item>
            ))}
          </ToggleGroup>
          <Popover>
            <Popover.Trigger>
              <Button aria-label="Another color" size="icon-small" variant="outline">
                <Plus />
              </Button>
            </Popover.Trigger>
            <Popover.Content align="start" aria-label="Another color">
              <ColorPicker.Root
                value={primary?.startsWith('#') ? primary : '#2563eb'}
                onValueChange={(color) => {
                  onChange(withAccent(theme, customAccent(color)))
                }}
              >
                <div className="theme-editor__picker">
                  <ColorPicker.Area />
                  <ColorPicker.Slider channel="hue" />
                  <ColorPicker.Input label="Accent color" />
                </div>
              </ColorPicker.Root>
            </Popover.Content>
          </Popover>
        </div>
      </Section>
      <Section title={corners.label}>
        <ToggleGroup
          aria-label={corners.label}
          className="theme-editor__tiles"
          type="single"
          value={answerOf(theme, corners) ?? null}
          onValueChange={(value) => {
            if (value !== null) {
              onChange(withAnswer(theme, corners, value))
            }
          }}
        >
          {corners.options.map((option) => (
            <ToggleGroup.Item key={option.value} value={option.value}>
              <span
                aria-hidden="true"
                className="theme-editor__corner"
                data-corner={option.value}
              />
              {option.label}
            </ToggleGroup.Item>
          ))}
        </ToggleGroup>
      </Section>
      <Section title={typefaces.label}>
        <Select.Root
          value={answerOf(theme, typefaces) ?? null}
          onValueChange={(value) => {
            onChange(withAnswer(theme, typefaces, value ?? 'default'))
          }}
        >
          <Select.Trigger aria-label={typefaces.label}>
            <Select.Value>
              {(value: string | null) =>
                typefaces.options.find((option) => option.value === value)?.label ?? 'Custom'
              }
            </Select.Value>
            <Select.Icon />
          </Select.Trigger>
          <Select.Content>
            <Select.List>
              {typefaces.options.map((option) => (
                <Select.Item key={option.value} value={option.value}>
                  {option.label}
                </Select.Item>
              ))}
            </Select.List>
          </Select.Content>
        </Select.Root>
      </Section>
      {segmented(density)}
      {segmented(shadows)}
      {segmented(motion)}
    </>
  )
}
