'use client'

import {
  type AnimatedIconComponent,
  Badge,
  Button,
  CopyButton,
  Disclosure,
  Play,
  SegmentedControl,
  useIconAnimation,
} from '@rayscale/frontier'
import Link from 'next/link'
import { type ReactElement, useMemo, useState } from 'react'

import {
  getRelatedIcons,
  iconCatalogByName,
  toImportStatement,
  toJsxSnippet,
  toJsxUsage,
  toPlaySnippet,
  toSvgMarkup,
} from '#/documentation/icon-catalog.ts'

import { HighlightedCode } from './highlighted-code.tsx'

import './icon-page.css'

const colors = ['default', 'muted', 'success', 'danger'] as const
const sizes = ['16', '24', '32', '48'] as const

type Color = (typeof colors)[number]
type Size = (typeof sizes)[number]

const colorLabels: { [color in Color]: string } = {
  default: 'Default',
  muted: 'Muted',
  success: 'Success',
  danger: 'Danger',
}

const sizeOptions = sizes.map(
  (size) => ({ label: size, value: size }) as const,
) satisfies readonly { value: Size; label: string }[]

const colorOptions = colors.map(
  (color) => ({ label: colorLabels[color], value: color }) as const,
) satisfies readonly { value: Color; label: string }[]

export interface IconPageProps {
  /** Kebab-case icon name from the route. */
  name: string
}

/** Interactive preview, copy actions, and metadata for one icon. */
export function IconPage({ name }: IconPageProps): ReactElement | null {
  const entry = iconCatalogByName.get(name)
  const [size, setSize] = useState<Size>('24')
  const [color, setColor] = useState<Color>('default')

  const terms = useMemo(() => {
    if (!entry) {
      return []
    }

    const ignored = new Set([entry.name.toLowerCase(), entry.component.toLowerCase()])

    return Array.from(
      new Set(
        [...entry.keywords, ...entry.tags, ...entry.aliases].filter(
          (term) => !ignored.has(term.toLowerCase()),
        ),
      ),
    )
  }, [entry])

  const related = useMemo(() => (entry ? getRelatedIcons(entry) : []), [entry])

  if (!entry) {
    return null
  }

  const animation = useIconAnimation()
  const Current = entry.iconComponent as AnimatedIconComponent

  return (
    <div className="icon-page">
      <header className="icon-page__header">
        <h1>{entry.component}</h1>
        <p className="icon-page__slug">{entry.name}</p>
        <p className="icon-page__description">{entry.description}</p>
      </header>

      <div className="icon-page__preview" data-color={color}>
        <Current aria-hidden="true" controls={animation} size={Number(size)} />
      </div>

      <div className="icon-page__controls">
        <SegmentedControl label="Size" onValueChange={setSize} size="small" value={size}>
          {sizeOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>
        <SegmentedControl label="Color" onValueChange={setColor} size="small" value={color}>
          {colorOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>
      </div>

      <div className="icon-page__actions">
        <Button
          size="small"
          onClick={() => {
            animation.play().catch(() => undefined)
          }}
        >
          <Play />
          Play animation
        </Button>
        <CopyButton label="Copy SVG" value={toSvgMarkup(entry)} />
        <CopyButton label="Copy JSX" value={toJsxUsage(entry)} />
        <CopyButton label="Copy import" value={toImportStatement(entry)} />
      </div>

      <section className="icon-page__section" aria-labelledby="icon-page-usage">
        <h2 id="icon-page-usage">Usage</h2>
        <HighlightedCode code={toJsxSnippet(entry)} language="tsx" />
        <p>An icon is decorative. Name the control that contains it, never the icon itself.</p>
        <p>It moves when its control is pointed at or pressed. To play it from code:</p>
        <HighlightedCode code={toPlaySnippet(entry)} language="tsx" />
        <Disclosure className="icon-page__markup" title="SVG markup">
          <HighlightedCode code={toSvgMarkup(entry)} language="xml" />
        </Disclosure>
      </section>

      <section className="icon-page__section" aria-labelledby="icon-page-metadata">
        <h2 id="icon-page-metadata">Metadata</h2>
        <dl className="icon-page__meta">
          <div>
            <dt>Categories</dt>
            <dd>
              {entry.categories.map((category) => (
                <Badge key={category} variant="secondary">
                  {category}
                </Badge>
              ))}
            </dd>
          </div>
          {terms.length > 0 ? (
            <div>
              <dt>Keywords</dt>
              <dd>
                {terms.map((term) => (
                  <Badge key={term} variant="outline">
                    {term}
                  </Badge>
                ))}
              </dd>
            </div>
          ) : null}
        </dl>
      </section>

      {related.length > 0 ? (
        <section className="icon-page__section" aria-labelledby="icon-page-related">
          <h2 id="icon-page-related">More like this</h2>
          <ul className="icon-page__related">
            {related.map((item) => (
              <li key={item.name}>
                <Link
                  className="icon-page__tile"
                  href={`/documentation/icons/${item.name}`}
                  title={item.description}
                >
                  <item.iconComponent aria-hidden="true" size={20} />
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
