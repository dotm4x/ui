import { type Theme, toCss } from '@dotm4x/ui-themes/theme'
import { useSyncExternalStore } from 'react'

/** The key under which the visitor's theme is remembered, as `{ name, css }`. */
export const themeStorageKey = 'm4x-theme'

const styleId = 'site-theme'
const changed = 'site-theme-change'

/**
 * Applies the remembered theme to the root element. It runs in the document head, before the first
 * paint, and again after a client-side move, which replaces that element.
 */
export const themeScript = `(function () {
  try {
    var saved = JSON.parse(window.localStorage.getItem('${themeStorageKey}'));
    var style = document.getElementById('${styleId}');
    if (!saved) {
      if (style) style.remove();
      delete document.documentElement.dataset.theme;
      return;
    }
    if (!style) {
      style = document.head.appendChild(document.createElement('style'));
      style.id = '${styleId}';
    }
    style.textContent = saved.css;
    document.documentElement.dataset.theme = saved.name;
  } catch (error) {}
})();`

export function readSiteTheme(): string {
  try {
    const saved = JSON.parse(window.localStorage.getItem(themeStorageKey) ?? 'null') as {
      name?: unknown
    } | null

    return typeof saved?.name === 'string' ? saved.name : 'default'
  } catch {
    return 'default'
  }
}

/** Remembers a theme and wears it. A theme that changes nothing goes back to dotm4x/ui. */
export function setSiteTheme(theme: Theme): void {
  const root = document.documentElement
  const changes = [theme.light, theme.dark, theme.shared].some((set) => Object.keys(set).length > 0)
  const saved = changes ? { name: theme.name, css: toCss(theme) } : null
  let style = document.getElementById(styleId)

  if (saved) {
    style ??= document.head.appendChild(
      Object.assign(document.createElement('style'), { id: styleId }),
    )
    style.textContent = saved.css
    root.dataset.theme = saved.name
  } else {
    style?.remove()
    delete root.dataset.theme
  }

  try {
    if (saved) {
      window.localStorage.setItem(themeStorageKey, JSON.stringify(saved))
    } else {
      window.localStorage.removeItem(themeStorageKey)
    }
  } catch {
    // Without storage the theme lasts as long as the page.
  }

  window.dispatchEvent(new Event(changed))
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener(changed, onChange)

  return () => {
    window.removeEventListener(changed, onChange)
  }
}

/** The name of the theme the site wears, shared by everything that offers to change it. */
export function useSiteTheme(): string {
  return useSyncExternalStore(subscribe, readSiteTheme, () => 'default')
}
