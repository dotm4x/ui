'use client'

import { Badge, Button, Popover } from '@rayscale/frontier'
import type { ReactElement } from 'react'

import { toRgb } from './colors.js'
import { contrast } from './theme.js'

const pairs: readonly [string, string, string, number][] = [
  ['Text on surface', '--frontier-color-text', '--frontier-color-surface', 4.5],
  ['Muted text on surface', '--frontier-color-text-muted', '--frontier-color-surface', 4.5],
  ['Text on accent', '--frontier-color-on-primary', '--frontier-color-primary', 4.5],
  ['Text on secondary', '--frontier-color-on-secondary', '--frontier-color-secondary', 4.5],
  ['Focus on surface', '--frontier-color-focus', '--frontier-color-surface', 3],
]

/** How many of the contrasts a theme must keep it passes, and each of them on demand. */
export function ContrastBadge({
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
        <Button aria-label="Contrast" size="small" variant="ghost">
          <Badge variant={passed === results.length ? 'secondary' : 'danger'}>
            AA {passed}/{results.length}
          </Badge>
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
