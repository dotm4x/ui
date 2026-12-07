import { DirectionProvider } from '@base-ui/react/direction-provider'
import { type ReactElement, type ReactNode, useContext, useEffect } from 'react'

import { localeContext } from '../../internal/i18n/context.js'

/** Props for {@link LocaleProvider}. */
export interface LocaleProviderProps {
  /** BCP 47 tag of the language, such as `es-MX` or `ar`. */
  locale: string
  /**
   * Reading direction.
   * @default The one of the language
   */
  dir?: 'ltr' | 'rtl' | undefined
  /** What reads in this language. */
  children?: ReactNode | undefined
}

const rightToLeft = new Set(['ar', 'dv', 'fa', 'he', 'ks', 'ps', 'ur', 'yi'])

/**
 * Sets the language of the components inside: their texts, the formats of dates and numbers, and
 * the reading direction. The outermost one also sets `lang` and `dir` on the document, so popups
 * follow.
 */
export function LocaleProvider({ locale, dir, children }: LocaleProviderProps): ReactElement {
  const nested = useContext(localeContext) !== undefined
  const direction = dir ?? (rightToLeft.has(locale.split('-')[0] ?? '') ? 'rtl' : 'ltr')

  useEffect(() => {
    if (nested) {
      return undefined
    }

    const root = document.documentElement
    const before = { lang: root.lang, dir: root.dir }
    root.lang = locale
    root.dir = direction

    return () => {
      root.lang = before.lang
      root.dir = before.dir
    }
  }, [direction, locale, nested])

  return (
    <localeContext.Provider value={locale}>
      <DirectionProvider direction={direction}>
        <div dir={direction} lang={locale} style={{ display: 'contents' }}>
          {children}
        </div>
      </DirectionProvider>
    </localeContext.Provider>
  )
}
