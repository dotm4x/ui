import { type ReactElement, useId } from 'react'

import { Popover } from '../../../overlays/popover/index.js'
import type { ModelViewerHotspotProps } from '../types.js'

/** A point on the model that people press to learn about it. */
export function Hotspot({
  children,
  label,
  normal,
  position,
}: ModelViewerHotspotProps): ReactElement {
  const id = useId()

  return (
    <Popover>
      <Popover.Trigger>
        <button
          type="button"
          className="m4x-model-viewer__hotspot"
          // The viewer places whatever takes one of its hotspot slots.
          slot={`hotspot-${id.replace(/[^a-zA-Z0-9-]/g, '')}`}
          data-position={position}
          data-normal={normal}
          data-visibility-attribute={normal === undefined ? undefined : 'visible'}
          data-facing={normal === undefined ? 'always' : undefined}
          aria-label={label}
        />
      </Popover.Trigger>
      <Popover.Content side="top" align="center">
        <Popover.Header>
          <Popover.Title>{label}</Popover.Title>
        </Popover.Header>
        {children}
      </Popover.Content>
    </Popover>
  )
}
