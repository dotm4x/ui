import { Button, Paragraph, Popover } from '@dotm4x/ui'
import { contrast } from '@dotm4x/ui-themes/theme'
import { memo, type ReactElement } from 'react'

import { toRgb } from './colors.ts'

/** What each pair is, its colors, the least it must reach, and whether it is read as text. */
const pairs: readonly [string, string, string, number, boolean][] = [
  ['Text on surface', '--m4x-color-text', '--m4x-color-surface', 4.5, true],
  ['Muted text on surface', '--m4x-color-text-muted', '--m4x-color-surface', 4.5, true],
  ['Text on accent', '--m4x-color-on-primary', '--m4x-color-primary', 4.5, true],
  ['Text on secondary', '--m4x-color-on-secondary', '--m4x-color-secondary', 4.5, true],
  ['Focus on surface', '--m4x-color-focus', '--m4x-color-surface', 3, false],
]

/** Past this, text is read at the highest level. */
const enhanced = 7

const levelOf = (ratio: number, minimum: number, text: boolean) => {
  if (ratio < minimum) {
    return 'Fail'
  }

  return text && ratio >= enhanced ? 'AAA' : 'AA'
}

/** How many of the contrasts a theme must keep it passes, and each of them on demand. */
function ContrastBadgeView({
  computed,
}: {
  computed: { [token: string]: string }
}): ReactElement | null {
  const results = pairs.flatMap(([label, front, back, minimum, text]) => {
    const [a, b] = [toRgb(computed[front] ?? ''), toRgb(computed[back] ?? '')]

    return a && b
      ? [
          {
            label,
            minimum,
            text,
            ratio: contrast(a, b),
            front: computed[front],
            back: computed[back],
          },
        ]
      : []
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
          AA {passed}/{results.length}
        </Button>
      </Popover.Trigger>
      <Popover.Content align="end" aria-label="Contrast" className="theme-editor__contrast">
        <Paragraph className="theme-editor__contrast-about">
          The pairs of colors people read. AA asks 4.5 for text and 3 for the focus ring.
        </Paragraph>
        <ul className="theme-editor__checks">
          {results.map(({ label, ratio, minimum, text, front, back }) => {
            const level = levelOf(ratio, minimum, text)

            return (
              <li key={label} data-level={level}>
                <span
                  aria-hidden="true"
                  className="theme-editor__sample"
                  style={
                    text
                      ? { color: front, background: back }
                      : { background: back, outlineColor: front }
                  }
                >
                  {text ? 'Aa' : ''}
                </span>
                <span>{label}</span>
                <strong>
                  {ratio.toFixed(2)}
                  {level === 'Fail' ? ` · needs ${String(minimum)}` : ''}
                </strong>
                <span className="theme-editor__level">{level}</span>
              </li>
            )
          })}
        </ul>
        {passed < results.length && (
          <Paragraph className="theme-editor__contrast-about">
            When one fails, make its two colors stand further apart.
          </Paragraph>
        )}
      </Popover.Content>
    </Popover>
  )
}

// Reading each color draws on a canvas: too slow to repeat on every step of a drag.
export const ContrastBadge = memo(ContrastBadgeView)
