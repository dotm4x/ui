import { Button, Search } from '@dotm4x/ui'
import { lazy, type ReactElement, Suspense, useEffect, useState } from 'react'

import './site-search.css'

const load = () => import('./search-dialog.tsx')
// A failed early load is not an error: opening the palette asks for it again.
const preload = () => void load().catch(() => undefined)
const SearchDialog = lazy(() => load().then((module) => ({ default: module.SearchDialog })))

/** Finds any page or icon: a button in the header, and `⌘K` or `Ctrl K` from anywhere. */
export function SiteSearch(): ReactElement {
  // Nothing until someone asks, so the palette is not downloaded with the page.
  const [open, setOpen] = useState<boolean>()

  useEffect(() => {
    // On the window, after the document: a palette in the page that takes the keys goes first.
    const toggle = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() !== 'k' ||
        !(event.metaKey || event.ctrlKey) ||
        event.altKey ||
        event.shiftKey ||
        event.repeat ||
        event.defaultPrevented
      ) {
        return
      }

      event.preventDefault()
      setOpen((current) => !current)
    }

    window.addEventListener('keydown', toggle)

    return () => {
      window.removeEventListener('keydown', toggle)
    }
  }, [])

  return (
    <>
      <Button
        aria-label="Search the documentation"
        className="site-search"
        size="small"
        variant="outline"
        onClick={() => {
          setOpen(true)
        }}
        onPointerEnter={preload}
      >
        <Search />
        <span className="site-search__text">Search</span>
      </Button>
      {open === undefined ? null : (
        <Suspense fallback={null}>
          <SearchDialog open={open} onOpenChange={setOpen} />
        </Suspense>
      )}
    </>
  )
}
