import { createContext, useContext } from 'react'

/** The language set by the closest `LocaleProvider`. Without one it is `undefined`. */
export const localeContext = createContext<string | undefined>(undefined)

export function useLocale(): string | undefined {
  return useContext(localeContext)
}
