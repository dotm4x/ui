import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { LocaleProvider } from '../../../../source/components/content/locale-provider/index.js'
import { Calendar } from '../../../../source/components/selection/calendar/calendar.js'

describe('right-to-left', () => {
  it('translates a component and turns its arrow keys around', () => {
    render(
      <LocaleProvider locale="ar">
        <Calendar defaultValue={new Date(2026, 0, 15)} />
      </LocaleProvider>,
    )

    expect(screen.getByRole('button', { name: 'الشهر التالي' })).toBeInTheDocument()
    const day = screen.getByRole('gridcell', { selected: true })
    const start = day.querySelector('button') ?? day
    start.focus()
    fireEvent.keyDown(start, { key: 'ArrowLeft' })

    // Left is forward when reading from the right.
    expect(document.activeElement?.textContent).toContain('16')
  })
})
