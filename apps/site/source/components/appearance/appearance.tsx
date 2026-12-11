import {
  Button,
  ChoiceGrid,
  Inline,
  Laptop,
  Moon,
  Palette,
  Paragraph,
  Popover,
  ScrollArea,
  SearchField,
  SegmentedControl,
  Stack,
  Sun,
} from '@dotm4x/ui'
import { catalog, findThemes } from '@dotm4x/ui-themes/options'
import { encodeTheme } from '@dotm4x/ui-themes/theme'
import { type ReactElement, useEffect, useState } from 'react'

import { useMode } from '#/components/mode/index.ts'
import { sitePath } from '#/site-path.ts'

import { readSiteTheme, setSiteTheme, useSiteTheme } from './site-theme.ts'
import { smoothChange } from './smooth-change.ts'

import './appearance.css'

const modes = [
  ['light', 'Light', Sun],
  ['dark', 'Dark', Moon],
  ['system', 'System', Laptop],
] as const

// Every tile is drawn, so only these are; searching finds the rest.
const shown = 24

/** Picks the mode and one of the catalog's themes for the whole site. */
export function Appearance(): ReactElement {
  const { preference, resolved, setPreference } = useMode()
  const name = useSiteTheme()
  const [query, setQuery] = useState('')
  const current = catalog.find((item) => item.theme.name === name)?.theme
  const found = findThemes(query, null)
  const first = found.slice(0, shown)
  // The chosen theme stays in the list, even past the ones that are drawn.
  const chosen = found.slice(shown).filter((item) => item.theme.name === name)
  const themes = [...chosen, ...first]

  // The remembered copy may be older than the catalog: wear the theme as it is written now.
  useEffect(() => {
    const saved = catalog.find((item) => item.theme.name === readSiteTheme())?.theme

    if (saved) {
      setSiteTheme(saved)
    }
  }, [])

  return (
    <Popover
      onOpenChange={() => {
        setQuery('')
      }}
    >
      <Popover.Trigger>
        <Button variant="ghost" size="icon" aria-label="Appearance">
          <Palette aria-hidden="true" />
        </Button>
      </Popover.Trigger>
      <Popover.Content align="end" className="appearance">
        <Stack gap={3}>
          <Popover.Title>Appearance</Popover.Title>
          <SegmentedControl
            aria-label="Mode"
            size="small"
            value={preference}
            onValueChange={(next) => {
              smoothChange(document.documentElement)
              setPreference(next)
            }}
          >
            {modes.map(([value, label, Icon]) => (
              <SegmentedControl.Item
                key={value}
                value={value}
                aria-label={label}
                icon={<Icon aria-hidden="true" />}
              />
            ))}
          </SegmentedControl>
          <SearchField
            aria-label="Search themes"
            placeholder="Search themes"
            value={query}
            onValueChange={setQuery}
          />
          <ScrollArea aria-label="Themes" className="appearance__themes">
            <ChoiceGrid
              aria-label="Theme"
              minItemWidth="7rem"
              value={name}
              onValueChange={(next) => {
                const item = catalog.find(({ theme }) => theme.name === next)

                if (item) {
                  smoothChange(document.documentElement)
                  setSiteTheme(item.theme)
                }
              }}
            >
              {themes.map(({ theme }) => (
                <ChoiceGrid.Item key={theme.name} value={theme.name}>
                  <ChoiceGrid.Media>
                    {/* A small screen wearing its own theme, whatever the page wears. */}
                    <span
                      aria-hidden="true"
                      className="appearance__preview"
                      data-theme="default"
                      data-mode={resolved}
                      style={{ ...theme.shared, ...theme[resolved] }}
                    >
                      <span className="appearance__card">
                        <span className="appearance__type">Aa</span>
                        <span className="appearance__line" />
                        <span className="appearance__button" />
                      </span>
                    </span>
                  </ChoiceGrid.Media>
                  <ChoiceGrid.Title>{theme.name}</ChoiceGrid.Title>
                </ChoiceGrid.Item>
              ))}
            </ChoiceGrid>
            {found.length === 0 && <Paragraph tone="muted">No theme matches.</Paragraph>}
            {found.length > themes.length && (
              <Paragraph size="small" tone="muted">
                {`${String(found.length - themes.length)} more. Search to find them.`}
              </Paragraph>
            )}
          </ScrollArea>
          <Inline justify="between">
            <Button
              variant="ghost"
              size="small"
              render={<a data-astro-reload href={sitePath('/themes')} />}
            >
              All themes
            </Button>
            <Button
              variant="outline"
              size="small"
              render={
                <a
                  data-astro-reload
                  href={sitePath(
                    current && name !== 'default'
                      ? `/playground#theme=${encodeTheme(current)}`
                      : '/playground',
                  )}
                />
              }
            >
              Customize
            </Button>
          </Inline>
        </Stack>
      </Popover.Content>
    </Popover>
  )
}
