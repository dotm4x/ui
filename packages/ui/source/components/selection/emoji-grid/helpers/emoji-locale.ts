/** The languages that have emoji data. */
const available = new Set(
  'bn da de en en-gb es es-mx et fi fr hi hu it ja ko lt ms nb nl pl pt ru sv th uk vi zh zh-hant'.split(
    ' ',
  ),
)

/** The emoji data that serves a locale, such as `pt` for `pt-BR`. English serves the rest. */
export function emojiLocale(locale: string): string {
  const tag = locale.toLowerCase()
  const [language = '', ...rest] = tag.split('-')

  if (language === 'zh' && rest.some((part) => ['hant', 'tw', 'hk', 'mo'].includes(part))) {
    return 'zh-hant'
  }

  if (available.has(tag)) {
    return tag
  }

  return available.has(language) ? language : 'en'
}
