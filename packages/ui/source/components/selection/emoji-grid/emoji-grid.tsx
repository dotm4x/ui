import { EmojiPicker as Frimousse } from 'frimousse'
import { forwardRef, useMemo, useRef, useState } from 'react'

import { Search } from '../../../icons/index.js'
import { Skeleton } from '../../feedback/skeleton/index.js'
import { classNames } from '../../internal/helpers/class-names.js'
import type { CssCustomProperties } from '../../internal/helpers/css-custom-properties.js'
import { omitUndefined } from '../../internal/helpers/omit-undefined.js'
import { useLocale } from '../../internal/i18n/context.js'
import { languageOf, useMessages } from '../../internal/i18n/messages.js'
import { AnimatedHighlight } from '../../internal/primitives/animated-highlight/animated-highlight.js'
import { useHighlightTarget } from '../../internal/primitives/animated-highlight/use-highlight-target.js'
import { Inline } from '../../layout/inline/index.js'

import { Categories } from './categories.js'
import { arabicEmojiResolver } from './helpers/arabic-emoji.js'
import { emojiLocale } from './helpers/emoji-locale.js'
import { messages } from './messages.js'
import { listComponents } from './parts.js'
import { SkinTone } from './skin-tone.js'
import type { EmojiGridProps, EmojiSkinTone } from './types.js'

import '../../internal/styles/visually-hidden.css'
import './emoji-grid.css'

export type { Emoji, EmojiGridProps, EmojiResolver, EmojiSkinTone } from './types.js'

/** Rows of placeholders that fill the view while the emoji arrive. */
const loadingRows = 7
const placeholderSize = 'var(--m4x-spacing-6)'

/**
 * A panel where people find an emoji: a search, a tab for each category, the name of the one under the
 * pointer or the arrow keys, and the skin tone. The emoji data is downloaded when it first shows.
 * It forwards its ref to the outer element. It is built on Frimousse.
 */
export const EmojiGrid = forwardRef<HTMLDivElement, EmojiGridProps>(function EmojiGrid(
  {
    className,
    columns = 9,
    defaultSkinTone = 'none',
    emojiDataUrl,
    emojiVersion,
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
  const provided = useLocale()
  const locale = provided ?? 'en'
  const arabic = languageOf(locale) === 'ar'
  const resolver = useMemo(
    () => resolveEmojiData ?? (arabic ? arabicEmojiResolver(emojiDataUrl) : undefined),
    [arabic, emojiDataUrl, resolveEmojiData],
  )
  const [internalTone, setInternalTone] = useState(defaultSkinTone)
  const [query, setQuery] = useState('')
  const viewportRef = useRef<HTMLDivElement>(null)
  const recentRef = useRef<HTMLDivElement>(null)
  // The list says which emoji is active; the recent ones are outside it and say it themselves.
  const recentHighlight = useHighlightTarget({
    containerRef: recentRef,
    enabled: true,
    selector: '.m4x-emoji-grid__emoji',
  })
  const tone = skinTone ?? internalTone
  const texts = useMessages(messages)
  const inlineStyle: CssCustomProperties = {
    '--_emoji-grid-columns': String(columns),
  }
  const recent = query === '' ? [...new Set(recentEmojis)].slice(0, columns) : []

  function changeTone(next: EmojiSkinTone): void {
    if (skinTone === undefined) {
      setInternalTone(next)
    }

    onSkinToneChange?.(next)
  }

  return (
    <Frimousse.Root
      {...props}
      {...omitUndefined({ emojiVersion, resolveEmojiData: resolver, emojibaseUrl: emojiDataUrl })}
      ref={ref}
      className={classNames('m4x-emoji-grid', className)}
      columns={columns}
      locale={arabic ? 'ar' : emojiLocale(locale)}
      skinTone={tone}
      style={{ ...inlineStyle, ...style }}
      onEmojiSelect={(emoji) => onEmojiSelect?.(emoji)}
    >
      <div className="m4x-emoji-grid__search">
        <Search aria-hidden="true" />
        <Frimousse.Search
          aria-label={texts.search}
          className="m4x-emoji-grid__input"
          placeholder={texts.search}
          onChange={(event) => {
            setQuery(event.target.value)
          }}
        />
      </div>
      <Categories disabled={query !== ''} label={texts.categories} viewportRef={viewportRef} />
      {recent.length > 0 && (
        <div aria-label={texts.recent} className="m4x-emoji-grid__recent" role="group">
          <div aria-hidden="true" className="m4x-emoji-grid__heading">
            {texts.recent}
          </div>
          <div
            ref={recentRef}
            className="m4x-emoji-grid__row"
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
                className="m4x-emoji-grid__emoji"
                type="button"
                onClick={() => onEmojiSelect?.({ emoji, label: emoji })}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      )}
      <Frimousse.Viewport ref={viewportRef} className="m4x-emoji-grid__viewport">
        <AnimatedHighlight followTargetShape />
        <Frimousse.Loading className="m4x-emoji-grid__loading">
          <span className="m4x-visually-hidden">{texts.loading}</span>
          <span aria-hidden="true" className="m4x-emoji-grid__placeholder-heading">
            <Skeleton height="var(--m4x-spacing-3)" radius="full" width="7rem" />
          </span>
          {Array.from({ length: columns * loadingRows }, (_, index) => (
            <Inline
              key={index}
              gap={0}
              justify="center"
              wrap={false}
              render={<span aria-hidden="true" />}
            >
              <Skeleton height={placeholderSize} radius="full" width={placeholderSize} />
            </Inline>
          ))}
        </Frimousse.Loading>
        <Frimousse.Empty className="m4x-emoji-grid__empty">{texts.empty}</Frimousse.Empty>
        <Frimousse.List className="m4x-emoji-grid__list" components={listComponents} />
      </Frimousse.Viewport>
      <div className="m4x-emoji-grid__footer">
        <Frimousse.ActiveEmoji>
          {({ emoji }) => (
            <div aria-hidden="true" className="m4x-emoji-grid__preview">
              {emoji && <span className="m4x-emoji-grid__preview-emoji">{emoji.emoji}</span>}
              <span className="m4x-emoji-grid__preview-label">{emoji?.label ?? texts.preview}</span>
            </div>
          )}
        </Frimousse.ActiveEmoji>
        <SkinTone labels={texts} value={tone} onChange={changeTone} />
      </div>
    </Frimousse.Root>
  )
})
