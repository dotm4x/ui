'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

import { appPath } from '#/site-path.js'

function isPlainLeftClick(event: MouseEvent): boolean {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  )
}

/**
 * Routes clicks on internal links through the Next.js router. The components
 * render native anchors, so one delegated handler gives every one of them
 * client-side navigation without wrapping each link.
 */
export function ClientLinks(): null {
  const router = useRouter()

  useEffect(() => {
    const handleClick = (event: MouseEvent): void => {
      if (!isPlainLeftClick(event) || !(event.target instanceof Element)) {
        return
      }

      const anchor = event.target.closest('a[href]')

      if (!(anchor instanceof HTMLAnchorElement)) {
        return
      }

      // A file, such as `llms.txt`, is not a page of the app: the browser opens it.
      if (
        (anchor.target !== '' && anchor.target !== '_self') ||
        anchor.hasAttribute('download') ||
        anchor.hasAttribute('data-native')
      ) {
        return
      }

      const url = new URL(anchor.href, window.location.href)
      const samePageHash =
        url.pathname === window.location.pathname &&
        url.search === window.location.search &&
        url.hash !== ''

      if (url.origin !== window.location.origin || samePageHash) {
        return
      }

      // The router adds the folder of the site by itself, and knows nothing outside it.
      const path = appPath(url.pathname)

      if (path === undefined) {
        return
      }

      event.preventDefault()
      router.push(`${path}${url.search}${url.hash}`)
    }

    document.addEventListener('click', handleClick)

    return () => {
      document.removeEventListener('click', handleClick)
    }
  }, [router])

  return null
}
