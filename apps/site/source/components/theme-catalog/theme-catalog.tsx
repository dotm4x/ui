import {
  Badge,
  Button,
  Center,
  CopyButton,
  Heading,
  Inline,
  Input,
  Moon,
  Paragraph,
  SearchField,
  SegmentedControl,
  SquarePen,
  Stack,
  Sun,
  Switch,
  Tabs,
} from '@dotm4x/ui'
import { catalog, type CatalogTheme, findThemes } from '@dotm4x/ui-themes/options'
import { encodeTheme, type Mode, toCss } from '@dotm4x/ui-themes/theme'
import { type ReactElement, useState } from 'react'

import { sitePath } from '#/site-path.ts'

import './theme-catalog.css'

const tags = [...new Set(catalog.flatMap((item) => item.tags))].sort()

/** A few real components wearing the theme. A picture: nothing in it can be reached. */
function Preview({ item, mode }: { item: CatalogTheme; mode: Mode }): ReactElement {
  const { theme } = item

  return (
    <Center
      inert
      className="theme-catalog__preview"
      data-mode={mode}
      data-theme="default"
      style={{ ...theme.shared, ...theme[mode] }}
    >
      <div className="theme-catalog__sample">
        <Inline>
          <Badge>New</Badge>
          <Badge variant="secondary">Draft</Badge>
          <Switch aria-label="Notify" defaultChecked />
        </Inline>
        <Input aria-label="Email" placeholder="you@example.com" />
        <Inline>
          <Button size="small">Create</Button>
          <Button size="small" variant="outline">
            Later
          </Button>
        </Inline>
      </div>
    </Center>
  )
}

/** One theme in a list: its picture, what it is, and what to do with it. */
export function ThemeCard({ item, mode }: { item: CatalogTheme; mode: Mode }): ReactElement {
  return (
    <li className="theme-catalog__item">
      <a
        aria-hidden="true"
        className="theme-catalog__cover"
        href={sitePath(`/themes/${item.theme.name}`)}
        tabIndex={-1}
      >
        <Preview item={item} mode={mode} />
      </a>
      <div className="theme-catalog__about">
        <Heading>
          <a href={sitePath(`/themes/${item.theme.name}`)}>{item.theme.name}</a>
        </Heading>
        <Paragraph>{item.description}</Paragraph>
        <Inline>
          {item.tags.map((name) => (
            <Badge key={name} variant="outline">
              {name}
            </Badge>
          ))}
        </Inline>
        <Inline>
          <Button
            render={
              <a
                data-astro-reload
                aria-label={`Customize ${item.theme.name}`}
                href={sitePath(`/playground#theme=${encodeTheme(item.theme)}`)}
              />
            }
            size="icon-small"
            variant="outline"
          >
            <SquarePen />
          </Button>
          {/* dotm4x/ui itself changes nothing, so it has no stylesheet to take. */}
          {toCss(item.theme) !== '' && (
            <CopyButton label="Copy" value={toCss(item.theme)} variant="primary" />
          )}
        </Inline>
      </div>
    </li>
  )
}

/** Every theme the site offers, to search, try, and take. */
export function ThemeCatalog(): ReactElement {
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState<string | null>(null)
  const [mode, setMode] = useState<Mode>('light')
  const found = findThemes(query, tag)

  return (
    <div className="theme-catalog">
      <header className="theme-catalog__heading">
        <Stack gap={5}>
          <Heading level={1}>Themes</Heading>
          <Paragraph>
            A theme changes colors, type, corners, and motion. The components stay the same.
          </Paragraph>
        </Stack>
        <Button render={<a data-astro-reload href={sitePath('/playground')} />}>
          Create your own theme
        </Button>
      </header>

      <div className="theme-catalog__filters">
        <div className="theme-catalog__search">
          <SearchField
            aria-label="Search themes"
            placeholder="Search themes"
            value={query}
            onValueChange={setQuery}
          />
        </div>
        <SegmentedControl
          aria-label="Preview mode"
          className="theme-catalog__mode"
          size="small"
          value={mode}
          onValueChange={(next) => {
            setMode(next)
          }}
        >
          <SegmentedControl.Item
            aria-label="Light"
            icon={<Sun aria-hidden="true" />}
            value="light"
          />
          <SegmentedControl.Item
            aria-label="Dark"
            icon={<Moon aria-hidden="true" />}
            value="dark"
          />
        </SegmentedControl>
      </div>

      <Tabs
        value={tag ?? 'all'}
        onValueChange={(next) => {
          setTag(next === 'all' ? null : next)
        }}
      >
        <Tabs.List aria-label="Style" className="theme-catalog__tags">
          {['all', ...tags].map((name) => (
            <Tabs.Trigger key={name} value={name}>
              {name === 'all' ? 'All' : name}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        <Tabs.Content value={tag ?? 'all'}>
          {found.length === 0 ? (
            <Paragraph role="status">No theme matches. Try another word or style.</Paragraph>
          ) : (
            <ul className="theme-catalog__grid">
              {found.map((item) => (
                <ThemeCard key={item.theme.name} item={item} mode={mode} />
              ))}
            </ul>
          )}
        </Tabs.Content>
      </Tabs>
    </div>
  )
}
