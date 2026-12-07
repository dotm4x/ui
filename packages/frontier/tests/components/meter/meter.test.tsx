import { render, screen } from '@testing-library/react'
import { createRef } from 'react'
import { describe, expect, it } from 'vitest'

import { Meter } from '../../../source/components/meter/index.js'

describe('Meter', () => {
  it('names the meter, and writes the amount as a percent of the range', () => {
    render(<Meter showValue label="Storage" max={200} value={50} />)
    const meter = screen.getByRole('meter', { name: 'Storage' })

    expect(meter.getAttribute('aria-valuenow')).toBe('50')
    expect(meter.getAttribute('aria-valuemax')).toBe('200')
    expect(document.querySelector('.frontier-meter__value')?.textContent).toBe('25%')
    expect(document.querySelector<HTMLElement>('.frontier-meter__indicator')?.style.width).toBe(
      '25%',
    )
  })

  it('writes the number with a format', () => {
    render(
      <Meter
        showValue
        format={{ style: 'unit', unit: 'gigabyte' }}
        label="Storage"
        locale="en-US"
        value={12}
      />,
    )

    expect(screen.getByText('12 GB')).toBeTruthy()
  })

  it('keeps the amount within its range', () => {
    render(<Meter aria-label="Load" value={140} />)

    expect(screen.getByRole('meter').getAttribute('aria-valuenow')).toBe('100')
  })
})

describe('Meter variant', () => {
  it('names what the amount means, and forwards the ref', () => {
    const ref = createRef<HTMLDivElement>()
    render(<Meter ref={ref} aria-label="Load" className="extra" value={1} variant="danger" />)

    expect(ref.current).toBe(screen.getByRole('meter'))
    expect(ref.current).toHaveClass('frontier-meter--danger', 'extra')
  })
})
