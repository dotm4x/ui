'use client'

import { Tabs } from '@rayscale/frontier'
import { lazy, type ReactElement, Suspense } from 'react'

const pieces = [
  {
    value: 'editor',
    label: 'Rich text editor',
    note: 'Writes Markdown, HTML, or JSON. Type / for blocks.',
    Example: lazy(
      () =>
        import('../../../documentation/content/components/fields/rich-text-editor/demos/default.js'),
    ),
  },
  {
    value: 'signature',
    label: 'Signature pad',
    note: 'Sign with a mouse, a finger, or a pen.',
    Example: lazy(
      () =>
        import('../../../documentation/content/components/fields/signature-pad/demos/default.js'),
    ),
  },
  {
    value: 'video',
    label: 'Video player',
    note: 'Chapters, captions, speeds, and picture in picture.',
    Example: lazy(
      () =>
        import('../../../documentation/content/components/content/video-player/demos/default.js'),
    ),
  },
  {
    value: 'model',
    label: '3D model viewer',
    note: 'Turn it, zoom it, open it in full view.',
    Example: lazy(
      () =>
        import('../../../documentation/content/components/content/model-viewer/demos/default.js'),
    ),
  },
]

export function Showpieces(): ReactElement {
  return (
    <Tabs defaultValue="editor" className="showpieces">
      <Tabs.List aria-label="Large components">
        {pieces.map(({ value, label }) => (
          <Tabs.Trigger key={value} value={value}>
            {label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {pieces.map(({ value, note, Example }) => (
        <Tabs.Content key={value} value={value}>
          <p className="showpieces__note">{note}</p>
          <div className="showpieces__stage">
            <Suspense fallback={<p role="status">Loading…</p>}>
              <Example />
            </Suspense>
          </div>
        </Tabs.Content>
      ))}
    </Tabs>
  )
}
