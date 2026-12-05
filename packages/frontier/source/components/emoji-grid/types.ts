import type { EmojiDataResolver } from 'frimousse'
import type { HTMLAttributes } from 'react'

/** An emoji, with its name in the language of the grid. */
export interface TEmoji {
  emoji: string
  label: string
}

/** Skin tone of the emoji that have one. `none` keeps their yellow. */
export type TEmojiSkinTone = 'dark' | 'light' | 'medium-dark' | 'medium-light' | 'medium' | 'none'

/** Loads the emoji data, to bring it from somewhere other than an address. */
export type TEmojiDataResolver = EmojiDataResolver

/** Texts of the grid, to write it in another language. The names of the emoji follow `locale`. */
export interface TEmojiGridLabels {
  /** Name of the row of category tabs. The categories are named after `locale`. */
  categories: string
  empty: string
  loading: string
  preview: string
  recent: string
  search: string
  skinTone: string
  tones: { [Tone in TEmojiSkinTone]: string }
}

/** Props for the panel where people find and choose an emoji. */
export type TEmojiGridProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /**
   * Emoji in each row. Defaults to `9`.
   * @default `9`
   */
  columns?: number | undefined
  /**
   * Skin tone at the start, in uncontrolled mode. Defaults to `none`.
   * @default `'none'`
   */
  defaultSkinTone?: TEmojiSkinTone | undefined
  /**
   * Where the Emojibase data is downloaded from, as `{url}/{locale}/data.json`. Defaults to the
   * jsDelivr CDN. Pass your own address to serve it yourself.
   * @default jsDelivr CDN
   */
  emojiDataUrl?: string | undefined
  /**
   * Newest emoji version to show. Defaults to the newest one that the browser can draw.
   * @default The browser's
   */
  emojiVersion?: number | undefined
  /**
   * The other texts.
   * @default In English
   */
  labels?: Partial<TEmojiGridLabels> | undefined
  /**
   * Language of the emoji names and of the search, such as `en` or `es`. Defaults to `en`.
   * @default `'en'`
   */
  locale?: string | undefined
  /** Called with the emoji that people choose. */
  onEmojiSelect?: ((emoji: TEmoji) => void) | undefined
  /** Called with the skin tone that people choose. */
  onSkinToneChange?: ((skinTone: TEmojiSkinTone) => void) | undefined
  /**
   * Emoji used lately, shown first. The app keeps them: the grid stores none.
   * @default `[]`
   */
  recentEmojis?: readonly string[] | undefined
  /** Loads the data in your own way. It wins over `emojiDataUrl`. */
  resolveEmojiData?: TEmojiDataResolver | undefined
  /** Skin tone in controlled mode. */
  skinTone?: TEmojiSkinTone | undefined
}
