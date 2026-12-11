import { type ReactElement, useRef } from 'react'

import { actions } from './sketches/actions.tsx'
import { backgrounds } from './sketches/backgrounds.tsx'
import { content } from './sketches/content.tsx'
import { effects } from './sketches/effects.tsx'
import { feedback } from './sketches/feedback.tsx'
import { fields } from './sketches/fields.tsx'
import { layout } from './sketches/layout.tsx'
import { navigation } from './sketches/navigation.tsx'
import { overlays } from './sketches/overlays.tsx'
import { selection } from './sketches/selection.tsx'
import { text } from './sketches/text.tsx'
import type { Sketches } from './types.ts'
import { useSketchMotion } from './use-sketch-motion.ts'

import './component-sketches.css'

export const sketches: Sketches = {
  ...actions,
  ...backgrounds,
  ...content,
  ...effects,
  ...feedback,
  ...fields,
  ...layout,
  ...navigation,
  ...overlays,
  ...selection,
  ...text,
}

/** The components that only show something. Their sketches stay still, as they do. */
export const still: ReadonlySet<string> = new Set([
  'about-dialog',
  'badge',
  'banner',
  'breadcrumb',
  'callout',
  'card',
  'code-block',
  'color-swatch',
  'container',
  'control-group',
  'description-list',
  'empty',
  'fieldset',
  'footer',
  'grid',
  'guide-frame',
  'header',
  'heading',
  'inline',
  'item',
  'label',
  'meter',
  'pager',
  'paragraph',
  'qr-code',
  'separator',
  'shortcut',
  'shortcuts-dialog',
  'skip-link',
  'stack',
  'stat',
  'table',
  'text',
  'timeline',
  'toolbar',
  'welcome-dialog',
  'aspect-ratio',
  'center',
  'spacer',
  'split',
  'sticky',
])

/** A component drawn as a skeleton, which moves while its card is pointed at if it ever moves. */
export function ComponentSketch({ name }: { name: string }): ReactElement | null {
  const Sketch = sketches[name]
  const frame = useRef<HTMLDivElement>(null)
  useSketchMotion(frame)

  return Sketch ? (
    <div
      ref={frame}
      aria-hidden="true"
      className={`component-gallery__preview sketch${still.has(name) ? ' sketch--still' : ''}`}
    >
      <Sketch />
    </div>
  ) : null
}
