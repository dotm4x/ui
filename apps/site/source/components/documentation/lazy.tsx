import { Paragraph } from '@dotm4x/ui'
import { lazy, type ReactElement, Suspense } from 'react'

// Each is for one page and brings the whole library, so no other page downloads it.
const LazyAvatarEditor = lazy(() => import('./avatar-editor.tsx'))
const LazyIconGallery = lazy(() => import('./icon-gallery.tsx'))

export function AvatarEditor(): ReactElement {
  return (
    <Suspense fallback={<Paragraph role="status">Loading editor…</Paragraph>}>
      <LazyAvatarEditor />
    </Suspense>
  )
}

export function IconGallery(): ReactElement {
  return (
    <Suspense fallback={<Paragraph role="status">Loading icons…</Paragraph>}>
      <LazyIconGallery />
    </Suspense>
  )
}
