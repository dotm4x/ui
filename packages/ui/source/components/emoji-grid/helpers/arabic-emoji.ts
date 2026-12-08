import type { EmojiResolver } from '../types.js'

/**
 * Emojibase has no Arabic. This takes its list of emoji and gives each one the Arabic name and
 * search words of CLDR, the Unicode data.
 */
const cdn = 'https://cdn.jsdelivr.net/npm'
const cldr = {
  annotations: `${cdn}/cldr-annotations-full@48/annotations/ar/annotations.json`,
  derived: `${cdn}/cldr-annotations-derived-full@48/annotationsDerived/ar/annotations.json`,
}

// shortcut: the newest version asked for by default, raise it as browsers draw newer emoji.
const newestVersion = 15.1

const tones = ['light', 'medium-light', 'medium', 'medium-dark', 'dark'] as const

/** The groups of Emojibase. The second one holds loose parts, which are not offered. */
const categories = [
  { index: 0, label: 'الوجوه والمشاعر' },
  { index: 1, label: 'الأشخاص والجسم' },
  { index: 3, label: 'الحيوانات والطبيعة' },
  { index: 4, label: 'الطعام والشراب' },
  { index: 5, label: 'السفر والأماكن' },
  { index: 6, label: 'الأنشطة' },
  { index: 7, label: 'الأشياء' },
  { index: 8, label: 'الرموز' },
  { index: 9, label: 'الأعلام' },
]

export interface EmojibaseEmoji {
  emoji: string
  label: string
  version: number
  group?: number
  subgroup?: number
  tags?: string[]
  skins?: { emoji: string; tone?: number | number[] }[]
}

export interface Annotations {
  [emoji: string]: { default?: string[]; tts?: string[] } | undefined
}

async function read<TData>(url: string, signal: AbortSignal | undefined): Promise<TData> {
  const response = await fetch(url, signal ? { signal } : {})

  if (!response.ok) {
    throw new Error(`The emoji data at ${url} could not be loaded.`)
  }

  return (await response.json()) as TData
}

export function toArabicData(
  emojis: readonly EmojibaseEmoji[],
  annotations: Annotations,
  version: number,
): Awaited<ReturnType<EmojiResolver>> {
  return {
    locale: 'ar',
    categories,
    skinTones: {
      light: 'فاتح',
      'medium-light': 'فاتح متوسط',
      medium: 'متوسط',
      'medium-dark': 'داكن متوسط',
      dark: 'داكن',
    },
    emojis: emojis.flatMap((entry) => {
      if (entry.group === undefined || entry.group === 2 || entry.version > version) {
        return []
      }

      // CLDR writes its keys without the variation selector.
      const words = annotations[entry.emoji.replaceAll('\u{FE0F}', '')]
      const skins = Object.fromEntries(
        (entry.skins ?? []).flatMap((skin) => {
          const tone = typeof skin.tone === 'number' ? tones[skin.tone - 1] : undefined

          return tone ? [[tone, skin.emoji]] : []
        }),
      )

      return [
        {
          emoji: entry.emoji,
          category: entry.group,
          label: words?.tts?.[0] ?? entry.label,
          tags: words?.default ?? entry.tags ?? [],
          version: entry.version,
          ...(entry.group === 9 && entry.subgroup === 98 ? { countryFlag: true as const } : {}),
          ...(Object.keys(skins).length > 0
            ? { skins: skins as { [TTone in (typeof tones)[number]]: string } }
            : {}),
        },
      ]
    }),
  }
}

/** Loads the emoji in Arabic. `emojiDataUrl` serves the list of emoji, as in other languages. */
export function arabicEmojiResolver(emojiDataUrl: string | undefined): EmojiResolver {
  return async (_locale, { emojiVersion, signal }) => {
    const [emojis, base, derived] = await Promise.all([
      read<EmojibaseEmoji[]>(
        `${emojiDataUrl ?? `${cdn}/emojibase-data@latest`}/en/data.json`,
        signal,
      ),
      read<{ annotations: { annotations: Annotations } }>(cldr.annotations, signal),
      read<{ annotationsDerived: { annotations: Annotations } }>(cldr.derived, signal),
    ])

    return toArabicData(
      emojis,
      { ...derived.annotationsDerived.annotations, ...base.annotations.annotations },
      emojiVersion ?? newestVersion,
    )
  }
}
