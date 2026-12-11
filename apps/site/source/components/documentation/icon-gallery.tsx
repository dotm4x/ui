import {
  Badge,
  Center,
  ChoiceGrid,
  ControlGroup,
  Heading,
  Inline,
  Paragraph,
  SearchField,
  Select,
} from '@dotm4x/ui'
import { type ReactElement, useMemo, useState } from 'react'

import { iconCatalog, type IconCatalogEntry, iconCategories } from '#/documentation/icon-catalog.ts'
import { sitePath } from '#/site-path.ts'

import { HighlightedCode } from './highlighted-code.tsx'

import './icon-gallery.css'

function IconDetail({ entry }: { entry: IconCatalogEntry }): ReactElement {
  const Current = entry.iconComponent

  return (
    <section className="icon-gallery__detail" aria-label={`${entry.component} icon`}>
      <Center className="icon-gallery__preview" aria-hidden="true">
        <Current size={48} />
      </Center>
      <div className="icon-gallery__facts">
        <Heading level={3}>{entry.component}</Heading>
        <Paragraph>{entry.description}</Paragraph>
        <Paragraph className="icon-gallery__badges">
          {entry.categories.map((category) => (
            <Badge key={category} variant="secondary">
              {category}
            </Badge>
          ))}
        </Paragraph>
        <HighlightedCode
          language="tsx"
          code={`import { ${entry.component} } from '@dotm4x/ui'\n\n<${entry.component} />`}
        />
      </div>
    </section>
  )
}

/**
 * Searchable catalog of every icon. `stacked` links each tile to the icon's
 * own page; `split` keeps the selected icon's usage beside the grid.
 */
export default function IconGallery({
  layout = 'stacked',
}: {
  /** `split` shows the selected icon beside the grid; `stacked` links each icon to its page. */
  layout?: 'split' | 'stacked'
}): ReactElement {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [selectedName, setSelectedName] = useState(iconCatalog[0]?.name)

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase()

    return iconCatalog.filter((entry) => {
      if (category !== 'all' && !entry.categories.includes(category)) {
        return false
      }

      return search.length === 0 || entry.searchText.includes(search)
    })
  }, [category, query])

  // A search that leaves the chosen icon out moves the choice to the first one found.
  const selected = filtered.find((entry) => entry.name === selectedName) ?? filtered[0]

  return (
    <div className="icon-gallery" data-layout={layout}>
      <Inline gap={3} justify="between">
        <ControlGroup className="icon-gallery__controls">
          <SearchField
            aria-label="Search icons"
            placeholder="Search icons…"
            value={query}
            onValueChange={setQuery}
          />
          <Select
            onValueChange={(value) => {
              setCategory(value ?? 'all')
            }}
            value={category}
          >
            <Select.Trigger aria-label="Filter icons by category">
              <Select.Value />
              <Select.Icon />
            </Select.Trigger>
            <Select.Content>
              <Select.List>
                {iconCategories.map((item) => (
                  <Select.Item key={item} value={item}>
                    {item === 'all' ? 'All categories' : item}
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Content>
          </Select>
        </ControlGroup>
        <Paragraph className="icon-gallery__count" role="status" aria-live="polite">
          {filtered.length} of {iconCatalog.length} icons
        </Paragraph>
      </Inline>

      <div className="icon-gallery__body">
        {filtered.length > 0 ? (
          <ChoiceGrid
            aria-label="Icons"
            className="icon-gallery__grid"
            minItemWidth="7rem"
            onValueChange={setSelectedName}
            value={layout === 'split' ? selected?.name : undefined}
          >
            {filtered.map((entry) => {
              const Current = entry.iconComponent
              const content = (
                <>
                  <ChoiceGrid.Media>
                    <Current aria-hidden="true" size={20} />
                  </ChoiceGrid.Media>
                  <span className="icon-gallery__label">{entry.name}</span>
                </>
              )

              return layout === 'split' ? (
                <ChoiceGrid.Item
                  className="icon-gallery__item"
                  // The catalogue is where one looks at them move.
                  data-icon-hover=""
                  key={entry.name}
                  title={entry.description}
                  value={entry.name}
                >
                  {content}
                </ChoiceGrid.Item>
              ) : (
                <ChoiceGrid.Item
                  render={
                    <a
                      href={sitePath(`/documentation/icons/${entry.name}`)}
                      title={entry.description}
                    />
                  }
                  className="icon-gallery__item"
                  data-icon-hover=""
                  key={entry.name}
                >
                  {content}
                </ChoiceGrid.Item>
              )
            })}
          </ChoiceGrid>
        ) : (
          <Paragraph className="icon-gallery__count">No icons match the current search.</Paragraph>
        )}
        {layout === 'split' && selected ? <IconDetail entry={selected} /> : null}
      </div>
    </div>
  )
}
