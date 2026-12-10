import { lazy, type ReactElement, Suspense } from 'react'

// Each is for one page and brings the whole library, so no other page downloads it.
const LazyAvatarEditor = lazy(() => import('./avatar-editor.tsx'))
const LazyIconGallery = lazy(() => import('./icon-gallery.tsx'))

export function AvatarEditor(): ReactElement {
  return (
    <Suspense fallback={<p role="status">Loading editor…</p>}>
      <LazyAvatarEditor />
    </Suspense>
  )
}

export function IconGallery(): ReactElement {
  return (
    <Suspense fallback={<p role="status">Loading icons…</p>}>
      <LazyIconGallery />
    </Suspense>
  )
}
