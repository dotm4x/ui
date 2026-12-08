import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import * as icons from '../../../../source/icons/generated.js'
import { createIcon, Icon, iconMetadata } from '../../../../source/icons/index.js'

const { Check } = icons

describe('Icon', () => {
  it('draws its shapes on the 24-unit grid and stays out of the accessibility tree', () => {
    const { container } = render(<Check data-testid="check" />)

    const icon = container.querySelector('svg')

    expect(icon).toHaveAttribute('viewBox', '0 0 24 24')
    expect(icon).toHaveAttribute('aria-hidden', 'true')
    expect(icon?.querySelector('path')).toHaveAttribute('d', 'm4 12 5 5L20 6')
  })

  it('sizes the icon from the size prop and defaults to 24', () => {
    const { container } = render(
      <>
        <Check data-testid="default" />
        <Check data-testid="small" size={16} />
      </>,
    )

    expect(container.querySelector('[data-testid="default"]')).toHaveAttribute('width', '24')
    expect(container.querySelector('[data-testid="small"]')).toHaveAttribute('width', '16')
    expect(container.querySelector('[data-testid="small"]')).toHaveAttribute('height', '16')
  })

  it('marks a size that was asked for, so the scale of the controls leaves it alone', () => {
    render(
      <>
        <Check data-testid="scaled" />
        <Check data-testid="asked" size={24} />
      </>,
    )

    expect(screen.getByTestId('scaled')).not.toHaveAttribute('data-sized')
    expect(screen.getByTestId('asked')).toHaveAttribute('data-sized')
  })

  it('forwards its class name, native props, and ref', () => {
    const ref = createRef<SVGSVGElement>()

    render(<Check ref={ref} className="custom-icon" data-testid="check" />)

    const icon = document.querySelector('[data-testid="check"]')

    expect(icon).toHaveClass('m4x-icon', 'custom-icon')
    expect(ref.current).toBe(icon)
  })

  it('creates a named icon that exposes its shapes', () => {
    const Dot = createIcon({
      name: 'Dot',
      iconNode: [['circle', { cx: 12, cy: 12, r: 4 }]],
    })

    expect(Dot.displayName).toBe('Dot')
    expect(Dot.iconNode).toEqual([['circle', { cx: 12, cy: 12, r: 4 }]])

    const { container } = render(<Dot />)

    expect(container.querySelector('circle')).toBeInTheDocument()
  })

  it('renders an icon node directly', () => {
    const { container } = render(<Icon iconNode={[['path', { d: 'M4 12h16' }]]} />)

    expect(container.querySelector('path')).toHaveAttribute('d', 'M4 12h16')
  })
  describe('movement', () => {
    const builtIn = iconMetadata.map((icon) => {
      const component = icons[icon.component as keyof typeof icons]

      return [icon.component, component] as const
    })

    const atRest =
      /^(?:(?:translate[XY]?\(0px(?:, 0px)?\)|scale[XY]?\(1\)|rotate\((?:0|-?360)deg\)) ?)+$/

    // A track that points at no shape, or ends away from the drawing, fails silently on screen.
    it.each(builtIn)('gives %s an animation that fits its drawing', (_, icon) => {
      expect(icon.animation.length).toBeGreaterThan(0)

      for (const { parts = [], keyframes, delay = 0, duration = 1 } of icon.animation) {
        expect(parts.filter((part) => part >= icon.iconNode.length)).toEqual([])
        expect(delay + duration).toBeLessThanOrEqual(1.4)
        expect(keyframes.opacity?.at(-1) ?? 1).toBe(1)
      }

      expect(icon.morph?.map((stroke) => stroke.length) ?? [10, 10, 10]).toEqual([10, 10, 10])

      // The shapes of a morphing icon are reused by the next one, so nothing may stay turned.
      if (icon.morph) {
        for (const { keyframes } of icon.animation) {
          expect(keyframes.transform?.at(-1) ?? 'scale(1)').toMatch(atRest)
        }
      }
    })

    const Pulse = createIcon({
      name: 'Pulse',
      iconNode: [['path', { d: 'M3 12h18' }]],
      motion: 'draw',
    })

    it('plays a generic movement only when animate is true', () => {
      const { container } = render(
        <>
          <Pulse animate data-testid="on" />
          <Pulse animate={false} data-testid="off" />
        </>,
      )

      expect(container.querySelector('[data-testid="on"]')).toHaveAttribute('data-animate')
      expect(container.querySelector('[data-testid="off"]')).not.toHaveAttribute('data-animate')
    })

    it('normalizes the path length of a drawn icon, so one rule draws any stroke', () => {
      const { container } = render(<Pulse />)

      expect(container.querySelector('path')).toHaveAttribute('pathLength', '1')
    })

    it('lets a custom icon choose its movement, and lets an instance override it', () => {
      const Spin = createIcon({
        name: 'Spin',
        iconNode: [['circle', { cx: 12, cy: 12, r: 8 }]],
        motion: 'sweep',
      })
      const { container } = render(
        <>
          <Spin data-testid="default" />
          <Spin data-testid="override" motion="turn" />
        </>,
      )

      expect(container.querySelector('[data-testid="default"]')).toHaveAttribute(
        'data-motion',
        'sweep',
      )
      expect(container.querySelector('[data-testid="override"]')).toHaveAttribute(
        'data-motion',
        'turn',
      )
    })
  })
})
