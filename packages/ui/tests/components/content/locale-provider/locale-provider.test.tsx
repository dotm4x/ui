import { cleanup, render, renderHook } from '@testing-library/react'
import type { ReactElement, ReactNode } from 'react'
import { describe, expect, it } from 'vitest'

import { LocaleProvider } from '../../../../source/components/content/locale-provider/index.js'
import {
  languageOf,
  type Messages,
  useMessages,
} from '../../../../source/components/internal/i18n/messages.js'

const texts = Object.fromEntries(
  ['ar', 'de', 'en', 'es', 'fr', 'it', 'ja', 'ko', 'pt-BR', 'ru', 'zh-CN'].map((l) => [
    l,
    { hi: l },
  ]),
) as Messages<{ hi: string }>

describe('LocaleProvider', () => {
  it('serves regional variants with their language, and the rest with English', () => {
    expect(['es-MX', 'pt', 'zh', 'zh-TW', 'sv', undefined].map(languageOf)).toEqual([
      'es',
      'pt-BR',
      'zh-CN',
      'en',
      'en',
      'en',
    ])
  })

  it('translates, and lets a given text win', () => {
    const wrapper = ({ children }: { children: ReactNode }): ReactElement => (
      <LocaleProvider locale="es-MX">{children}</LocaleProvider>
    )

    expect(renderHook(() => useMessages(texts), { wrapper }).result.current.hi).toBe('es')
    expect(renderHook(() => useMessages(texts, { hi: 'own' }), { wrapper }).result.current.hi).toBe(
      'own',
    )
    expect(renderHook(() => useMessages(texts)).result.current.hi).toBe('en')
  })

  it('sets the direction on the document, and gives it back', () => {
    cleanup()
    document.documentElement.removeAttribute('dir')
    const { unmount } = render(<LocaleProvider locale="ar">مرحبا</LocaleProvider>)

    expect(document.documentElement.dir).toBe('rtl')
    unmount()
    expect(document.documentElement.dir).toBe('')
  })
})
