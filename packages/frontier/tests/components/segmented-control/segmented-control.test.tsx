import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { SegmentedControl } from '../../../source/components/segmented-control/index.js'
import { assertDefined } from '../../../source/internal/helpers/assert-defined.js'
import * as holdInside from '../../../source/internal/helpers/hold-inside.js'

const sampleOptions = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
] as const

describe('SegmentedControl', () => {
  describe('Rendering', () => {
    it('renders every option and exposes accessible radiogroup and radio roles', () => {
      render(
        <SegmentedControl aria-label="Timeframe" defaultValue="day">
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const group = screen.getByRole('radiogroup', { name: 'Timeframe' })
      expect(group).toBeInTheDocument()

      const radios = screen.getAllByRole('radio')
      expect(radios).toHaveLength(3)
      expect(screen.getByRole('radio', { name: 'Day' })).toBeChecked()
      expect(screen.getByRole('radio', { name: 'Week' })).not.toBeChecked()
      expect(screen.getByRole('radio', { name: 'Month' })).not.toBeChecked()
    })

    it('applies the selected state correctly to the initial option', () => {
      render(
        <SegmentedControl aria-label="Timeframe" defaultValue="month">
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      expect(screen.getByRole('radio', { name: 'Month' })).toBeChecked()
      expect(screen.getByRole('radio', { name: 'Day' })).not.toBeChecked()
    })

    it.each(['small', 'medium', 'large'] as const)('supports the %s size', (size) => {
      render(
        <SegmentedControl size={size} aria-label={`Timeframe ${size}`} defaultValue="day">
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const group = screen.getByRole('radiogroup', {
        name: `Timeframe ${size}`,
      })
      expect(group).toHaveClass(`frontier-segmented-control--${size}`)
    })

    it('renders optional icons with aria-hidden', () => {
      render(
        <SegmentedControl aria-label="View format" defaultValue="list">
          {[
            {
              label: 'List',
              value: 'list',
              icon: <span data-testid="list-icon">Icon</span>,
            },
            { label: 'Grid', value: 'grid' },
          ].map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const icon = screen.getByTestId('list-icon').parentElement
      expect(icon).toHaveAttribute('aria-hidden', 'true')
      expect(screen.getByRole('radio', { name: 'List' })).toBeInTheDocument()
    })

    it('handles empty options list gracefully without crashing', () => {
      render(<SegmentedControl aria-label="Empty control" />)

      const group = screen.getByRole('radiogroup', { name: 'Empty control' })
      expect(group).toBeInTheDocument()
      expect(screen.queryAllByRole('radio')).toHaveLength(0)
    })

    it('handles a single option correctly', () => {
      render(
        <SegmentedControl aria-label="Single option control" defaultValue="only">
          {[{ label: 'Only', value: 'only' }].map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const radio = screen.getByRole('radio', { name: 'Only' })
      expect(radio).toBeChecked()
    })
  })

  describe('Selection', () => {
    it('supports uncontrolled usage and updates selection on user click', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()

      render(
        <SegmentedControl aria-label="Timeframe" defaultValue="day" onValueChange={onValueChange}>
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const weekRadio = screen.getByRole('radio', { name: 'Week' })
      await user.click(weekRadio)

      expect(weekRadio).toBeChecked()
      expect(screen.getByRole('radio', { name: 'Day' })).not.toBeChecked()
      expect(onValueChange).toHaveBeenCalledTimes(1)
      expect(onValueChange).toHaveBeenCalledWith('week')
    })

    it('supports controlled usage with value and onChange', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()

      function ControlledTestComponent() {
        const [value, setValue] = useState('day')
        return (
          <SegmentedControl
            aria-label="Controlled timeframe"
            value={value}
            onValueChange={(val) => {
              setValue(val)
              onValueChange(val)
            }}
          >
            {sampleOptions.map(({ label, ...option }) => (
              <SegmentedControl.Item key={option.value} {...option}>
                {label}
              </SegmentedControl.Item>
            ))}
          </SegmentedControl>
        )
      }

      render(<ControlledTestComponent />)

      const monthRadio = screen.getByRole('radio', { name: 'Month' })
      await user.click(monthRadio)

      expect(monthRadio).toBeChecked()
      expect(onValueChange).toHaveBeenCalledWith('month')
    })

    it('does not call onValueChange when clicking an already selected option', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()

      render(
        <SegmentedControl aria-label="Timeframe" defaultValue="day" onValueChange={onValueChange}>
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const dayRadio = screen.getByRole('radio', { name: 'Day' })
      await user.click(dayRadio)

      expect(onValueChange).not.toHaveBeenCalled()
    })

    it('updates correctly when parent changes the controlled value', () => {
      const { rerender } = render(
        <SegmentedControl aria-label="Timeframe" value="day">
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      expect(screen.getByRole('radio', { name: 'Day' })).toBeChecked()

      rerender(
        <SegmentedControl aria-label="Timeframe" value="month">
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      expect(screen.getByRole('radio', { name: 'Month' })).toBeChecked()
      expect(screen.getByRole('radio', { name: 'Day' })).not.toBeChecked()
    })

    it('supports form integration and sets FormData with name prop', async () => {
      const user = userEvent.setup()

      render(
        <form aria-label="Preferences form">
          <SegmentedControl name="period" aria-label="Period" defaultValue="day">
            {sampleOptions.map(({ label, ...option }) => (
              <SegmentedControl.Item key={option.value} {...option}>
                {label}
              </SegmentedControl.Item>
            ))}
          </SegmentedControl>
        </form>,
      )

      const form = document.querySelector('form')
      if (!form) {
        throw new Error('Expected form to be present')
      }

      expect(new FormData(form).get('period')).toBe('day')

      await user.click(screen.getByRole('radio', { name: 'Month' }))
      expect(new FormData(form).get('period')).toBe('month')
    })
  })

  describe('Disabled states', () => {
    it('does not allow selection of disabled options', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()

      render(
        <SegmentedControl
          aria-label="Delivery tier"
          defaultValue="standard"
          onValueChange={onValueChange}
        >
          {[
            { label: 'Standard', value: 'standard' },
            { label: 'Express', value: 'express', disabled: true },
            { label: 'Overnight', value: 'overnight' },
          ].map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const expressRadio = screen.getByRole('radio', { name: 'Express' })
      expect(expressRadio).toBeDisabled()

      await user.click(expressRadio)

      expect(expressRadio).not.toBeChecked()
      expect(screen.getByRole('radio', { name: 'Standard' })).toBeChecked()
      expect(onValueChange).not.toHaveBeenCalled()
    })

    it('disables the entire control when requested', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()

      render(
        <SegmentedControl
          disabled
          aria-label="Disabled timeframe"
          defaultValue="day"
          onValueChange={onValueChange}
        >
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const group = screen.getByRole('radiogroup', {
        name: 'Disabled timeframe',
      })
      expect(group).toHaveAttribute('aria-disabled', 'true')
      expect(group).toHaveAttribute('data-disabled')

      const allRadios = screen.getAllByRole('radio')
      for (const radio of allRadios) {
        expect(radio).toBeDisabled()
      }

      await user.click(screen.getByRole('radio', { name: 'Week' }))
      expect(onValueChange).not.toHaveBeenCalled()
      expect(screen.getByRole('radio', { name: 'Day' })).toBeChecked()
    })

    it('handles all-disabled options correctly', () => {
      render(
        <SegmentedControl aria-label="All disabled" defaultValue="a">
          {[
            { label: 'A', value: 'a', disabled: true },
            { label: 'B', value: 'b', disabled: true },
          ].map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const radios = screen.getAllByRole('radio')
      expect(radios[0]).toBeDisabled()
      expect(radios[1]).toBeDisabled()
      expect(radios[0]).toBeChecked()
    })

    it('does not move selection to an unrelated option when the current selection is absent', () => {
      render(
        <SegmentedControl aria-label="Missing selection" value={'nonexistent'}>
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const radios = screen.getAllByRole('radio')
      for (const radio of radios) {
        expect(radio).not.toBeChecked()
      }
    })
  })

  describe('Keyboard and accessibility', () => {
    it('supports visible group label via label prop and links via aria-labelledby', () => {
      render(
        <SegmentedControl label="Reporting Interval" defaultValue="day">
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const group = screen.getByRole('radiogroup', {
        name: 'Reporting Interval',
      })
      expect(group).toBeInTheDocument()
      expect(screen.getByText('Reporting Interval')).toBeInTheDocument()
    })

    it('supports aria-labelledby pointing to an external element', () => {
      render(
        <>
          <h2 id="external-heading">External Filter</h2>
          <SegmentedControl aria-labelledby="external-heading" defaultValue="day">
            {sampleOptions.map(({ label, ...option }) => (
              <SegmentedControl.Item key={option.value} {...option}>
                {label}
              </SegmentedControl.Item>
            ))}
          </SegmentedControl>
        </>,
      )

      const group = screen.getByRole('radiogroup', { name: 'External Filter' })
      expect(group).toHaveAttribute('aria-labelledby', 'external-heading')
    })

    it('supports arrow-key navigation according to radio group behavior', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()

      render(
        <SegmentedControl aria-label="Timeframe" defaultValue="day" onValueChange={onValueChange}>
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const dayRadio = screen.getByRole('radio', { name: 'Day' })
      const weekRadio = screen.getByRole('radio', { name: 'Week' })
      const monthRadio = screen.getByRole('radio', { name: 'Month' })

      dayRadio.focus()
      expect(dayRadio).toHaveFocus()

      await user.keyboard('{ArrowRight}')
      expect(weekRadio).toHaveFocus()
      expect(weekRadio).toBeChecked()
      expect(onValueChange).toHaveBeenCalledWith('week')

      await user.keyboard('{ArrowRight}')
      expect(monthRadio).toHaveFocus()
      expect(monthRadio).toBeChecked()
      expect(onValueChange).toHaveBeenCalledWith('month')

      await user.keyboard('{ArrowLeft}')
      expect(weekRadio).toHaveFocus()
      expect(weekRadio).toBeChecked()
    })

    it('moves selection to the first and last enabled options with Home and End', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()
      render(
        <SegmentedControl aria-label="Timeframe" defaultValue="week" onValueChange={onValueChange}>
          {[
            { label: 'Day', value: 'day', disabled: true },
            { label: 'Week', value: 'week' },
            { label: 'Month', value: 'month' },
            { label: 'Year', value: 'year', disabled: true },
          ].map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )
      screen.getByRole('radio', { name: 'Week' }).focus()
      await user.keyboard('{End}')
      expect(screen.getByRole('radio', { name: 'Month' })).toHaveFocus()
      expect(screen.getByRole('radio', { name: 'Month' })).toBeChecked()
      await user.keyboard('{Home}')
      expect(screen.getByRole('radio', { name: 'Week' })).toHaveFocus()
      expect(screen.getByRole('radio', { name: 'Week' })).toBeChecked()
      expect(onValueChange).toHaveBeenNthCalledWith(1, 'month')
      expect(onValueChange).toHaveBeenNthCalledWith(2, 'week')
    })

    it('skips disabled options during arrow key navigation', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()

      render(
        <SegmentedControl
          aria-label="Delivery tiers"
          defaultValue="standard"
          onValueChange={onValueChange}
        >
          {[
            { label: 'Standard', value: 'standard' },
            { label: 'Express', value: 'express', disabled: true },
            { label: 'Overnight', value: 'overnight' },
          ].map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const standardRadio = screen.getByRole('radio', { name: 'Standard' })
      const overnightRadio = screen.getByRole('radio', { name: 'Overnight' })

      standardRadio.focus()
      await user.keyboard('{ArrowRight}')

      expect(overnightRadio).toHaveFocus()
      expect(overnightRadio).toBeChecked()
      expect(onValueChange).toHaveBeenCalledWith('overnight')
    })

    it('selects an unchecked option using Spacebar', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()

      render(
        <SegmentedControl aria-label="Unset timeframe" onValueChange={onValueChange}>
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const dayRadio = screen.getByRole('radio', { name: 'Day' })
      expect(dayRadio).not.toBeChecked()

      dayRadio.focus()
      await user.keyboard(' ')

      expect(dayRadio).toBeChecked()
      expect(onValueChange).toHaveBeenCalledWith('day')
    })

    it('supports tab navigation into the active radio option', async () => {
      const user = userEvent.setup()

      render(
        <div>
          <button type="button">Before</button>
          <SegmentedControl aria-label="Timeframe" defaultValue="week">
            {sampleOptions.map(({ label, ...option }) => (
              <SegmentedControl.Item key={option.value} {...option}>
                {label}
              </SegmentedControl.Item>
            ))}
          </SegmentedControl>
          <button type="button">After</button>
        </div>,
      )

      const beforeButton = screen.getByRole('button', { name: 'Before' })
      const weekRadio = screen.getByRole('radio', { name: 'Week' })
      const afterButton = screen.getByRole('button', { name: 'After' })

      beforeButton.focus()
      expect(beforeButton).toHaveFocus()

      await user.tab()
      expect(weekRadio).toHaveFocus()

      await user.tab()
      expect(afterButton).toHaveFocus()
    })
  })

  describe('Motion and edge cases', () => {
    it('renders the animated selection indicator on the selected option', () => {
      const { container } = render(
        <SegmentedControl aria-label="Timeframe" defaultValue="week">
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const indicators = container.querySelectorAll('.frontier-segmented-control__indicator')
      expect(indicators).toHaveLength(1)

      const group = screen.getByRole('radiogroup', { name: 'Timeframe' })
      const weekItem = screen
        .getByRole('radio', { name: 'Week' })
        .closest('.frontier-segmented-control__item')
      expect(weekItem).toHaveAttribute('data-selected')
      expect(weekItem).toHaveAttribute('data-selector-item')
      expect(indicators[0]?.parentElement).toBe(group)
      expect(indicators[0]).toHaveAttribute('aria-hidden', 'true')
    })

    it('does not render an indicator when no option is selected', () => {
      const { container } = render(
        <SegmentedControl aria-label="Unselected">
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const indicators = container.querySelectorAll('.frontier-segmented-control__indicator')
      expect(indicators).toHaveLength(0)
    })

    it('handles reduced-motion preference without affecting selection', async () => {
      const user = userEvent.setup()
      const onValueChange = vi.fn()

      const originalMatchMedia: unknown = Reflect.get(window, 'matchMedia')
      window.matchMedia = vi.fn().mockImplementation((query: string) => ({
        matches: query.includes('prefers-reduced-motion: reduce'),
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }))

      try {
        render(
          <SegmentedControl
            aria-label="Reduced motion timeframe"
            defaultValue="day"
            onValueChange={onValueChange}
          >
            {sampleOptions.map(({ label, ...option }) => (
              <SegmentedControl.Item key={option.value} {...option}>
                {label}
              </SegmentedControl.Item>
            ))}
          </SegmentedControl>,
        )

        const monthRadio = screen.getByRole('radio', { name: 'Month' })
        await user.click(monthRadio)

        expect(monthRadio).toBeChecked()
        expect(onValueChange).toHaveBeenCalledWith('month')
      } finally {
        Reflect.set(window, 'matchMedia', originalMatchMedia)
      }
    })

    it('forwards container ref properly', () => {
      const ref = createRef<HTMLDivElement>()

      render(
        <SegmentedControl ref={ref} aria-label="Ref timeframe" defaultValue="day">
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      expect(ref.current).toBeInstanceOf(HTMLDivElement)
      expect(ref.current).toHaveAttribute('role', 'radiogroup')
    })

    it('extends the indicator to the container padding on the first option', () => {
      const original = window.getComputedStyle.bind(window)
      vi.spyOn(window, 'getComputedStyle').mockImplementation((element) =>
        element.getAttribute('role') === 'radiogroup'
          ? ({ paddingLeft: '3px', paddingRight: '3px' } as CSSStyleDeclaration)
          : original(element),
      )
      vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
        this: HTMLElement,
      ) {
        const rectAt = (left: number, width: number) => ({
          x: left,
          y: 0,
          left,
          top: 0,
          right: left + width,
          bottom: 40,
          width,
          height: 40,
          toJSON: () => ({}),
        })
        if (this.getAttribute('role') === 'radiogroup') {
          return rectAt(0, 306)
        }

        const items = Array.from(
          this.parentElement?.querySelectorAll('.frontier-segmented-control__item') ?? [],
        )
        const index = items.indexOf(this)
        return index === -1 ? rectAt(0, 0) : rectAt(3 + index * 100, 100)
      })
      const { container } = render(
        <SegmentedControl aria-label="Padded timeframe" defaultValue="day">
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )
      const indicator = container.querySelector<HTMLElement>(
        '.frontier-segmented-control__indicator',
      )
      expect(indicator?.style.left).toBe('0px')
      expect(indicator?.style.width).toBe('103px')

      vi.restoreAllMocks()
    })

    it('selects an option when the indicator is dragged', () => {
      const onValueChange = vi.fn()

      const { container } = render(
        <SegmentedControl
          aria-label="Draggable timeframe"
          defaultValue="day"
          onValueChange={onValueChange}
        >
          {sampleOptions.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const group = screen.getByRole('radiogroup', {
        name: 'Draggable timeframe',
      })
      const indicator = container.querySelector('.frontier-segmented-control__indicator')

      expect(indicator).toBeInTheDocument()

      const dayItem = screen
        .getByRole('radio', { name: 'Day' })
        .closest('.frontier-segmented-control__item')

      const monthItem = screen
        .getByRole('radio', { name: 'Month' })
        .closest('.frontier-segmented-control__item')

      if (!dayItem || !monthItem) {
        throw new Error('Expected option elements to exist')
      }

      vi.spyOn(group, 'getBoundingClientRect').mockReturnValue({
        x: 0,
        y: 0,
        left: 0,
        top: 0,
        right: 300,
        bottom: 40,
        width: 300,
        height: 40,
        toJSON: () => ({}),
      })

      vi.spyOn(dayItem, 'getBoundingClientRect').mockReturnValue({
        x: 0,
        y: 0,
        left: 0,
        top: 0,
        right: 100,
        bottom: 40,
        width: 100,
        height: 40,
        toJSON: () => ({}),
      })

      vi.spyOn(monthItem, 'getBoundingClientRect').mockReturnValue({
        x: 200,
        y: 0,
        left: 200,
        top: 0,
        right: 300,
        bottom: 40,
        width: 100,
        height: 40,
        toJSON: () => ({}),
      })

      const pointerEvent = (target: Element, type: string, clientX: number, pointerId = 1) => {
        const event = new Event(type, { bubbles: true, cancelable: true })
        Object.defineProperties(event, {
          clientX: { value: clientX },
          clientY: { value: 20 },
          pointerId: { value: pointerId },
          button: { value: 0 },
        })
        target.dispatchEvent(event)
      }

      pointerEvent(dayItem, 'pointerdown', 40)
      pointerEvent(group, 'pointermove', 240)
      pointerEvent(group, 'pointerup', 240)

      expect(onValueChange).toHaveBeenCalledWith('month')
    })

    it('keeps the previous selection when the indicator is released over a disabled option', () => {
      const onValueChange = vi.fn()
      const rect = (left: number, width: number) => ({
        x: left,
        y: 0,
        left,
        top: 0,
        right: left + width,
        bottom: 40,
        width,
        height: 40,
        toJSON: () => ({}),
      })
      render(
        <SegmentedControl
          aria-label="Draggable timeframe with disabled end"
          defaultValue="day"
          onValueChange={onValueChange}
        >
          {[
            { label: 'Day', value: 'day' },
            { label: 'Week', value: 'week' },
            { label: 'Month', value: 'month', disabled: true },
          ].map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>,
      )

      const group = screen.getByRole('radiogroup', {
        name: 'Draggable timeframe with disabled end',
      })
      const dayItem = screen
        .getByRole('radio', { name: 'Day' })
        .closest('.frontier-segmented-control__item')
      const weekItem = screen
        .getByRole('radio', { name: 'Week' })
        .closest('.frontier-segmented-control__item')
      const monthItem = screen
        .getByRole('radio', { name: 'Month' })
        .closest('.frontier-segmented-control__item')

      if (!dayItem || !weekItem || !monthItem) {
        throw new Error('Expected option elements to exist')
      }

      vi.spyOn(group, 'getBoundingClientRect').mockReturnValue(rect(0, 300))
      vi.spyOn(dayItem, 'getBoundingClientRect').mockReturnValue(rect(0, 100))
      vi.spyOn(weekItem, 'getBoundingClientRect').mockReturnValue(rect(100, 100))
      vi.spyOn(monthItem, 'getBoundingClientRect').mockReturnValue(rect(200, 100))

      const pointerEvent = (target: Element, type: string, clientX: number) => {
        const event = new Event(type, { bubbles: true, cancelable: true })
        Object.defineProperties(event, {
          clientX: { value: clientX },
          clientY: { value: 20 },
          pointerId: { value: 1 },
          button: { value: 0 },
        })
        target.dispatchEvent(event)
      }

      pointerEvent(dayItem, 'pointerdown', 40)
      pointerEvent(group, 'pointermove', 240)
      pointerEvent(group, 'pointerup', 240)
      expect(onValueChange).not.toHaveBeenCalled()
      expect(screen.getByRole('radio', { name: 'Day' })).toBeChecked()
    })
  })
})

describe('a hidden SegmentedControl', () => {
  it.each(['day', 'month'])('measures nothing for %s, whatever the padding', (value) => {
    // jsdom lays nothing out, as for a control in a hidden tab panel.
    const { container } = render(
      <SegmentedControl aria-label="Timeframe" defaultValue={value} style={{ padding: 3 }}>
        {[
          { label: 'Day', value: 'day' },
          { label: 'Month', value: 'month' },
        ].map(({ label, ...option }) => (
          <SegmentedControl.Item key={option.value} {...option}>
            {label}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl>,
    )

    expect(
      container.querySelector<HTMLElement>('.frontier-segmented-control__indicator')?.style.width,
    ).toMatch(/^0(px)?$/)
  })
})

describe('dragging onto a disabled option', () => {
  it('follows the pointer all the way, and goes back on release', () => {
    const onValueChange = vi.fn()
    render(
      <SegmentedControl aria-label="Plan" defaultValue="pro" onValueChange={onValueChange}>
        {[
          { label: 'Free', value: 'free' },
          { label: 'Pro', value: 'pro' },
          { label: 'Enterprise', value: 'enterprise', disabled: true },
        ].map(({ label, ...option }) => (
          <SegmentedControl.Item key={option.value} {...option}>
            {label}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl>,
    )
    const group = screen.getByRole('radiogroup')
    const rect = (left: number, width: number): DOMRect =>
      ({ left, width, right: left + width, top: 0, height: 30 }) as DOMRect
    const labels = [...group.querySelectorAll<HTMLElement>('.frontier-segmented-control__item')]

    vi.spyOn(group, 'getBoundingClientRect').mockReturnValue(rect(0, 300))
    labels.forEach((label, index) => {
      vi.spyOn(label, 'getBoundingClientRect').mockReturnValue(rect(index * 100, 100))
    })
    // Measured again now that the control has a size.
    fireEvent(window, new Event('resize'))

    const selected = assertDefined(labels[1])
    const indicator = (): HTMLElement | null =>
      group.querySelector('.frontier-segmented-control__indicator')

    fireEvent.pointerDown(selected, { button: 0, clientX: 150, pointerId: 1 })
    fireEvent.pointerMove(selected, { clientX: 290, pointerId: 1 })
    fireEvent.pointerUp(selected, { clientX: 290, pointerId: 1 })

    expect(onValueChange).not.toHaveBeenCalled()
    expect(indicator()).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Pro' })).toBeChecked()
  })
})

describe('a SegmentedControl inside a scaled canvas', () => {
  it('places the indicator in its own pixels, not in those of the screen', () => {
    render(
      <SegmentedControl aria-label="Department" defaultValue="men">
        {[
          { label: 'All', value: 'all' },
          { label: 'Men', value: 'men' },
          { label: 'Women', value: 'women' },
        ].map(({ label, ...option }) => (
          <SegmentedControl.Item key={option.value} {...option}>
            {label}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl>,
    )
    const group = screen.getByRole('radiogroup')
    const rect = (left: number, width: number): DOMRect => ({ left, width }) as DOMRect

    // 300 wide, drawn at one and a half times.
    Object.defineProperty(group, 'offsetWidth', { value: 300 })
    vi.spyOn(group, 'getBoundingClientRect').mockReturnValue(rect(0, 450))
    group
      .querySelectorAll<HTMLElement>('.frontier-segmented-control__item')
      .forEach((item, index) => {
        vi.spyOn(item, 'getBoundingClientRect').mockReturnValue(rect(index * 150, 150))
      })
    fireEvent(window, new Event('resize'))
    fireEvent.keyDown(group, { key: 'End' })

    const indicator = group.querySelector<HTMLElement>('.frontier-segmented-control__indicator')

    expect(indicator?.style.left).toBe('200px')
    expect(indicator?.style.width).toBe('100px')
  })
})

describe('a SegmentedControl springing to a narrower option', () => {
  it('is not pulled back by the cap that holds a drag inside', async () => {
    const user = userEvent.setup()
    const hold = vi.spyOn(holdInside, 'holdInside')
    render(
      <SegmentedControl aria-label="View" defaultValue="preview">
        {[
          { label: 'Preview', value: 'preview' },
          { label: 'Code', value: 'code' },
        ].map(({ label, ...option }) => (
          <SegmentedControl.Item key={option.value} {...option}>
            {label}
          </SegmentedControl.Item>
        ))}
      </SegmentedControl>,
    )
    const group = screen.getByRole('radiogroup')
    Object.defineProperty(group, 'clientWidth', { value: 150 })

    await user.click(screen.getByRole('radio', { name: 'Code' }))

    // jsdom drops the value of the style, so what is asked of the cap is read: no end, no cap.
    expect(hold).toHaveBeenCalled()
    expect(hold.mock.calls.every(([end]) => end === 0)).toBe(true)
  })
})
