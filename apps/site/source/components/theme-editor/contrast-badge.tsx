'use client'

import { Button, Check, Popover, TriangleAlert } from '@dotm4x/ui'
import { contrast } from '@dotm4x/ui-themes/theme'
import { memo, type ReactElement } from 'react'

import { toRgb } from './colors.ts'

const pairs: readonly [string, string, string, number][] = [
  ['Text on surface', '--m4x-color-text', '--m4x-color-surface', 4.5],
  ['Muted text on surface', '--m4x-color-text-muted', '--m4x-color-surface', 4.5],
  ['Text on accent', '--m4x-color-on-primary', '--m4x-color-primary', 4.5],
  ['Text on secondary', '--m4x-color-on-secondary', '--m4x-color-secondary', 4.5],
  ['Focus on surface', '--m4x-color-focus', '--m4x-color-surface', 3],
]

/** How many of the contrasts a theme must keep it passes, and each of them on demand. */
function ContrastBadgeView({
  computed,
}: {
  computed: { [token: string]: string }
}): ReactElement | null {
  const results = pairs.flatMap(([label, front, back, minimum]) => {
    const [a, b] = [toRgb(computed[front] ?? ''), toRgb(computed[back] ?? '')]

    return a && b ? [{ label, minimum, ratio: contrast(a, b) }] : []
  })
  const passed = results.filter(({ ratio, minimum }) => ratio >= minimum).length

  if (results.length === 0) {
    return null
  }

  return (
    <Popover>
      <Popover.Trigger>
        <Button
          aria-label={`Contrast: AA ${String(passed)} of ${String(results.length)} pass`}
          className={passed === results.length ? undefined : 'theme-editor__failing'}
          size="small"
          variant="outline"
        >
          {passed === results.length ? <Check /> : <TriangleAlert />}
          AA {passed}/{results.length}
        </Button>
      </Popover.Trigger>
      <Popover.Content align="end" aria-label="Contrast">
        <ul className="theme-editor__checks">
          {results.map(({ label, ratio, minimum }) => (
            <li key={label} data-passed={ratio >= minimum}>
              <span>{label}</span>
              <strong>
                {ratio.toFixed(2)} {ratio >= minimum ? '' : `needs ${String(minimum)}`}
              </strong>
            </li>
          ))}
        </ul>
      </Popover.Content>
    </Popover>
  )
}

// Reading each color draws on a canvas: too slow to repeat on every step of a drag.
export const ContrastBadge = memo(ContrastBadgeView)
