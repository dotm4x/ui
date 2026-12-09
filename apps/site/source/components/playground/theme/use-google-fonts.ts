import { googleFontUrls } from '@dotm4x/ui-themes/google-fonts'
import { useEffect } from 'react'

/** Loads the Google families the theme asks for. A sheet once added stays: undo may want it back. */
export function useGoogleFonts(values: { [token: string]: string }): void {
  useEffect(() => {
    for (const href of googleFontUrls(values)) {
      if (!document.head.querySelector(`link[href="${href}"]`)) {
        document.head.append(
          Object.assign(document.createElement('link'), { rel: 'stylesheet', href }),
        )
      }
    }
  }, [values])
}
