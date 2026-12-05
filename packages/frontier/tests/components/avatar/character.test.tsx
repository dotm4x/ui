import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { contrast } from '../../../source/components/avatar/character/color.js'
import { layoutCharacter } from '../../../source/components/avatar/character/layout.js'
import {
  Avatar,
  characterPalette,
  Crown,
  defineCast,
  Happy,
  Mad,
  roundShape,
} from '../../../source/components/avatar/index.js'

const cast = defineCast()
const seeds = Array.from({ length: 400 }, (_, index) => `person-${String(index)}`)

describe('characters', () => {
  it('draws the same one from the same text, whatever its case', () => {
    expect(layoutCharacter(' Max@Ray ', cast)).toEqual(layoutCharacter('max@ray', cast))
    expect(layoutCharacter('ana', cast)).not.toEqual(layoutCharacter('max', cast))
  })

  // The same text must keep giving the same face from one version to the next. If this fails, the
  // faces of everybody change: do not update it without meaning to break them.
  it('keeps the faces it has given', () => {
    const faces = ['max', 'ada', 'grace', 'alan', 'linus', 'ken'].map((seed) => {
      const { accessory, colors, eyes, paths } = layoutCharacter(seed, cast)
      const drawn = [...paths, ...eyes.map((eye) => `${eye.path}${eye.lean.toFixed(2)}`)].join('')
      let sum = 7

      for (let at = 0; at < drawn.length; at += 1) {
        sum = (sum * 31 + drawn.charCodeAt(at)) >>> 0
      }

      return `${seed} ${colors.body} ${accessory?.name ?? '-'} ${String(paths.length)} ${String(sum)}`
    })

    expect(faces).toMatchInlineSnapshot(`
      [
        "max #f9bdea - 3 738515634",
        "ada #7a4a21 - 3 3638788123",
        "grace #f2a93b Crown 6 145141487",
        "alan #f2a93b Bow 1 762120229",
        "linus #b4232f Cap 3 923402694",
        "ken #b7c6ff Glasses 1 836134561",
      ]
    `)
  })

  it('keeps every number sound and the eyes on the canvas', () => {
    for (const seed of seeds) {
      const { paths, eyes, anchors } = layoutCharacter(seed, cast)

      expect([...paths, ...eyes.map((eye) => eye.path)].join('')).not.toMatch(/NaN|Infinity/)
      expect(anchors.eyes.x).toBeGreaterThan(0)
      expect(anchors.eyes.x).toBeLessThan(100)
    }
  })

  it('keeps the eyes readable on every color of the palette', () => {
    for (const { body, eyes } of characterPalette) {
      expect(contrast(body, eyes), `${eyes} on ${body}`).toBeGreaterThanOrEqual(4.5)
    }
  })

  it('takes a cast of its own', () => {
    const own = defineCast({ shapes: [roundShape], accessories: [] })

    expect(layoutCharacter('max', own).paths).toHaveLength(1)
    expect(layoutCharacter('max', own).accessory).toBeUndefined()
  })

  it('shows as Avatar.Character with its expression and accessories', () => {
    const Party = () => ({ ...Happy(), label: 'Celebrating' })
    const { container, rerender } = render(
      <Avatar>
        <Avatar.Character accessories={[Crown]} expression={Party} seed="max" />
      </Avatar>,
    )

    expect(screen.getByRole('img', { name: 'Celebrating' })).toBeInTheDocument()
    expect(container.firstElementChild).toHaveClass('frontier-avatar--character')
    expect(container.querySelector('path[fill="#f4c026"]')).toBeInTheDocument()
    // It stands for the placeholder, too.
    expect(container.querySelector('.frontier-avatar__fallback--default')).toBeNull()

    rerender(
      <Avatar>
        <Avatar.Character animated expression={Mad} seed="max" />
      </Avatar>,
    )
    expect(screen.getByRole('img', { name: 'Mad' })).toBeInTheDocument()
  })

  it('answers a press on the button that holds it, and goes back', () => {
    vi.useFakeTimers()
    render(
      <button type="button">
        <Avatar>
          <Avatar.Character on={{ press: Happy }} seed="max" />
        </Avatar>
      </button>,
    )
    // A click on the button, as the keyboard makes it.
    fireEvent.click(screen.getByRole('button'))
    expect(screen.getByRole('img', { name: 'Happy' })).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(screen.queryByRole('img', { name: 'Happy' })).not.toBeInTheDocument()
    vi.useRealTimers()
  })
})
