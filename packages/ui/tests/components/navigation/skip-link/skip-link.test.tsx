import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { LocaleProvider } from '../../../../source/components/content/locale-provider/index.js'
import { SkipLink } from '../../../../source/components/navigation/skip-link/index.js'

describe('SkipLink', () => {
  it('links to the content by default and moves the focus there', () => {
    render(
      <>
        <SkipLink />
        <main id="content">Content</main>
      </>,
    )

    const link = screen.getByRole('link', { name: 'Skip to content' })
    expect(link).toHaveAttribute('href', '#content')

    fireEvent.click(link)

    expect(screen.getByRole('main')).toHaveFocus()
    expect(screen.getByRole('main')).toHaveAttribute('tabindex', '-1')
  })

  it('takes its own words and target, and does nothing when the target is missing', () => {
    render(<SkipLink href="#results">Skip to results</SkipLink>)

    const link = screen.getByRole('link', { name: 'Skip to results' })
    fireEvent.click(link)

    expect(link).toHaveAttribute('href', '#results')
  })

  it('speaks the language of the provider', () => {
    render(
      <LocaleProvider locale="es">
        <SkipLink />
      </LocaleProvider>,
    )

    expect(screen.getByRole('link', { name: 'Saltar al contenido' })).toBeInTheDocument()
  })
})
