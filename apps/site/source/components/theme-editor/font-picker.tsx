'use client'

import { googleFamily, googleFontValue } from '@frontier/themes/google-fonts'
import { Combobox } from '@rayscale/frontier'
import { type ReactElement, useEffect, useState } from 'react'

type TFont = readonly [family: string, category: string, variable: number]

const popular = [
  'Inter',
  'Roboto',
  'Open Sans',
  'Poppins',
  'Montserrat',
  'Lato',
  'Nunito',
  'DM Sans',
  'Playfair Display',
  'Lora',
  'JetBrains Mono',
  'Fira Code',
]

// Enough to scroll; searching finds the rest.
const shown = 50

const rank = (family: string) => {
  const index = popular.indexOf(family)

  return index === -1 ? popular.length : index
}

const fallback = 'default'

/** A combobox of the Google families, most used first. */
export function FontPicker({
  label,
  value,
  category,
  onChange,
}: {
  label: string
  /** The font stack the token holds. */
  value: string
  /** Receives nothing to go back to the font of the system. */
  onChange: (value: string | undefined) => void
  /** Offers only the families of one kind. */
  category?: string
}): ReactElement {
  const [query, setQuery] = useState('')
  const [fonts, setFonts] = useState<readonly TFont[]>([])
  const current = googleFamily(value)

  // The list is long: it stays out of the first load of the editor.
  useEffect(() => {
    import('@frontier/themes/google-fonts.json')
      .then((list) => {
        setFonts(list.default as unknown as readonly TFont[])
      })
      .catch(() => {
        // Without the list the field still offers the default.
      })
  }, [])

  const wanted = query.trim().toLowerCase()
  // The combobox draws every item it gets, so it only gets the first ones.
  const found = fonts
    .filter(
      ([family, kind]) => (!category || kind === category) && family.toLowerCase().includes(wanted),
    )
    .sort(([a], [b]) => rank(a) - rank(b))
    .slice(0, shown)
    .map(([family]) => family)
  // The chosen family stays among them, or the field would forget its name.
  const families = current && !wanted && !found.includes(current) ? [current, ...found] : found
  const items = [
    ...(wanted ? [] : [{ value: fallback, label: 'Default' }]),
    ...families.map((family) => ({ value: family, label: family })),
  ]
  const kindOf = (family: string) => fonts.find(([name]) => name === family)

  return (
    <div className="theme-editor__font">
      <Combobox
        items={items}
        value={current ?? fallback}
        onOpenChange={() => {
          setQuery('')
        }}
        onValueChange={(next) => {
          if (next !== null) {
            const font = kindOf(next)
            onChange(font ? googleFontValue(font[0], font[1]) : undefined)
          }
        }}
      >
        <Combobox.Input
          label={label}
          placeholder="Search Google fonts"
          onChange={(event) => {
            setQuery(event.target.value)
          }}
        >
          <Combobox.Trigger />
        </Combobox.Input>
        <Combobox.Content>
          <Combobox.List>
            {(option) => {
              const font = kindOf(option.value)

              return (
                <Combobox.Item value={option.value}>
                  <span className="theme-editor__font-option">
                    {option.label}
                    {font && (
                      <small>
                        {font[1]}
                        {font[2] ? ', variable' : ''}
                      </small>
                    )}
                  </span>
                </Combobox.Item>
              )
            }}
          </Combobox.List>
          <Combobox.Empty>No font matches.</Combobox.Empty>
        </Combobox.Content>
      </Combobox>
    </div>
  )
}
