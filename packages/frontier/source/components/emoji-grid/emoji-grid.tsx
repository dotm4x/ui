import { EmojiPicker as Frimousse } from 'frimousse'
import { forwardRef, useRef, useState } from 'react'

import { Search } from '../../icons/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import type { TCssCustomProperties } from '../../internal/helpers/css-custom-properties.js'
import { omitUndefined } from '../../internal/helpers/omit-undefined.js'
import { AnimatedHighlight } from '../../internal/primitives/animated-highlight/animated-highlight.js'
import { useHighlightTarget } from '../../internal/primitives/animated-highlight/use-highlight-target.js'
import { Skeleton } from '../skeleton/skeleton.js'

import { Categories } from './categories.js'
import { listComponents } from './parts.js'
import { SkinTone } from './skin-tone.js'
import type { TEmojiGridLabels, TEmojiGridProps, TEmojiSkinTone } from './types.js'

import '../../internal/styles/visually-hidden.css'
import './emoji-grid.css'

export type {
  TEmoji,
  TEmojiDataResolver,
  TEmojiGridLabels,
  TEmojiGridProps,
  TEmojiSkinTone,
} from './types.js'

const defaultLabels: TEmojiGridLabels = {
  categories: 'Categories',
  empty: 'No emoji found',
  loading: 'Loading emoji',
  preview: 'Choose an emoji',
  recent: 'Recent',
  search: 'Search emoji',
  skinTone: 'Skin tone',
  tones: {
    none: 'Default',
    light: 'Light',
    'medium-light': 'Medium light',
    medium: 'Medium',
    'medium-dark': 'Medium dark',
    dark: 'Dark',
  },
}

/** Rows of placeholders that fill the view while the emoji arrive. */
const loadingRows = 7
const placeholderSize = 'var(--frontier-spacing-6)'

/**
 * A panel where people find an emoji: a search, a tab for each category, the name of the one under the
 * pointer or the arrow keys, and the skin tone. The emoji data is downloaded when it first shows.
 * It forwards its ref to the outer element. It is built on Frimousse.
 */
export const EmojiGrid = forwardRef<HTMLDivElement, TEmojiGridProps>(function EmojiGrid(
  {
    className,
    columns = 9,
    defaultSkinTone = 'none',
    emojiDataUrl,
    emojiVersion,
    labels,
    locale = 'en',
    onEmojiSelect,
    onSkinToneChange,
    recentEmojis = [],
    resolveEmojiData,
    skinTone,
    style,
    ...props
  },
  ref,
) {
  const [internalTone, setInternalTone] = useState(defaultSkinTone)
  const [query, setQuery] = useState('')
  const viewportRef = useRef<HTMLDivElement>(null)
  const recentRef = useRef<HTMLDivElement>(null)
  // The list says which emoji is active; the recent ones are outside it and say it themselves.
  const recentHighlight = useHighlightTarget({
    containerRef: recentRef,
    enabled: true,
    selector: '.frontier-emoji-grid__emoji',
  })
  const tone = skinTone ?? internalTone
  const texts = { ...defaultLabels, ...labels }
  const inlineStyle: TCssCustomProperties = {
    '--_emoji-grid-columns': String(columns),
  }
  const recent = query === '' ? [...new Set(recentEmojis)].slice(0, columns) : []

  function changeTone(next: TEmojiSkinTone): void {
    if (skinTone === undefined) {
      setInternalTone(next)
    }

    onSkinToneChange?.(next)
  }

  return (
    <Frimousse.Root
      {...props}
      {...omitUndefined({ emojiVersion, resolveEmojiData, emojibaseUrl: emojiDataUrl })}
      ref={ref}
      className={classNames('frontier-emoji-grid', className)}
      columns={columns}
      locale={locale}
      skinTone={tone}
      style={{ ...inlineStyle, ...style }}
      onEmojiSelect={(emoji) => onEmojiSelect?.(emoji)}
    >
      <div className="frontier-emoji-grid__search">
        <Search aria-hidden="true" />
        <Frimousse.Search
          aria-label={texts.search}
          className="frontier-emoji-grid__input"
          placeholder={texts.search}
          onChange={(event) => {
            setQuery(event.target.value)
          }}
        />
      </div>
      <Categories disabled={query !== ''} label={texts.categories} viewportRef={viewportRef} />
      {recent.length > 0 && (
        <div aria-label={texts.recent} className="frontier-emoji-grid__recent" role="group">
          <div aria-hidden="true" className="frontier-emoji-grid__heading">
            {texts.recent}
          </div>
          <div
            ref={recentRef}
            className="frontier-emoji-grid__row"
            onBlurCapture={recentHighlight.handleBlurCapture}
            onFocusCapture={recentHighlight.handleFocusCapture}
            onPointerLeave={recentHighlight.handlePointerLeave}
            onPointerOver={recentHighlight.handlePointerOver}
          >
            <AnimatedHighlight followTargetShape />
            {recent.map((emoji) => (
              <button
                key={emoji}
                aria-label={emoji}
                className="frontier-emoji-grid__emoji"
                type="button"
                onClick={() => onEmojiSelect?.({ emoji, label: emoji })}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      )}
      <Frimousse.Viewport ref={viewportRef} className="frontier-emoji-grid__viewport">
        <AnimatedHighlight followTargetShape />
        <Frimousse.Loading className="frontier-emoji-grid__loading">
          <span className="frontier-visually-hidden">{texts.loading}</span>
          <span aria-hidden="true" className="frontier-emoji-grid__placeholder-heading">
            <Skeleton height="var(--frontier-spacing-3)" radius="full" width="7rem" />
          </span>
          {Array.from({ length: columns * loadingRows }, (_, index) => (
            <span key={index} aria-hidden="true" className="frontier-emoji-grid__placeholder">
              <Skeleton height={placeholderSize} radius="full" width={placeholderSize} />
            </span>
          ))}
        </Frimousse.Loading>
        <Frimousse.Empty className="frontier-emoji-grid__empty">{texts.empty}</Frimousse.Empty>
        <Frimousse.List className="frontier-emoji-grid__list" components={listComponents} />
      </Frimousse.Viewport>
      <div className="frontier-emoji-grid__footer">
        <Frimousse.ActiveEmoji>
          {({ emoji }) => (
            <div aria-hidden="true" className="frontier-emoji-grid__preview">
              {emoji && <span className="frontier-emoji-grid__preview-emoji">{emoji.emoji}</span>}
              <span className="frontier-emoji-grid__preview-label">
                {emoji?.label ?? texts.preview}
              </span>
            </div>
          )}
        </Frimousse.ActiveEmoji>
        <SkinTone labels={texts} value={tone} onChange={changeTone} />
      </div>
    </Frimousse.Root>
  )
})
