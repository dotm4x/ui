import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { LocaleProvider } from '../../../../source/components/content/locale-provider/index.js'
import { Tour } from '../../../../source/components/overlays/tour/index.js'

const steps = (
  <>
    <Tour.Step title="Welcome">A short walk.</Tour.Step>
    <Tour.Step target="#search" title="Search" />
    <Tour.Step target="#missing" title="Settings" />
  </>
)

function getDialog(name: string): HTMLElement {
  return screen.getByRole('dialog', { name })
}

/** Presses a button once the card of the step is in. */
async function press(name: string): Promise<void> {
  await waitFor(() => {
    expect(document.querySelector('.m4x-tour--leaving')).toBeNull()
  })
  await userEvent.click(await screen.findByRole('button', { name }))
}

describe('Tour', () => {
  beforeEach(() => {
    Element.prototype.scrollIntoView = vi.fn()
  })

  it('walks forward and back, and finishes on the last step', async () => {
    const onFinish = vi.fn()
    const onOpenChange = vi.fn()
    render(
      <Tour defaultOpen onFinish={onFinish} onOpenChange={onOpenChange}>
        {steps}
      </Tour>,
    )

    expect(getDialog('Welcome').textContent).toContain('Step 1 of 3')
    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull()

    await press('Next')
    await press('Next')
    await press('Back')
    expect(await screen.findByRole('dialog', { name: 'Search' })).toBeTruthy()

    await press('Next')
    await screen.findByRole('button', { name: 'Done' })
    expect(screen.queryByRole('button', { name: 'Skip tour' })).toBeNull()
    await press('Done')

    expect(onFinish).toHaveBeenCalledOnce()
    expect(onOpenChange).toHaveBeenCalledWith(false)
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull()
    })
  })

  it('lights up the element of the step, with room around it', async () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: HTMLElement,
    ) {
      return this.id === 'search' ? new DOMRect(100, 50, 200, 40) : new DOMRect()
    })
    render(
      <>
        <input aria-label="Find" id="search" />
        <Tour defaultOpen defaultStep={1}>
          {steps}
        </Tour>
      </>,
    )
    const light = document.querySelector<HTMLElement>('.m4x-tour__spotlight')

    expect(light?.style.getPropertyValue('--_tour-x')).toBe('92px')
    expect(light?.style.getPropertyValue('--_tour-width')).toBe('216px')

    // A step whose element is not there goes to the middle, with the page dimmed.
    await press('Next')
    expect(light?.hasAttribute('data-empty')).toBe(true)
    await waitFor(() => {
      expect(document.querySelector('.m4x-tour__positioner--centered')).toBeTruthy()
    })
    vi.restoreAllMocks()
  })

  it('lets the card of a step leave before the next one comes in', async () => {
    const onStepChange = vi.fn()
    render(
      <Tour defaultOpen onStepChange={onStepChange}>
        {steps}
      </Tour>,
    )

    await press('Next')
    expect(getDialog('Welcome').className).toContain('m4x-tour--leaving')

    // A second press meanwhile does not skip a step.
    await userEvent.click(screen.getByRole('button', { name: 'Next' }), { pointerEventsCheck: 0 })

    const next = await screen.findByRole('dialog', { name: 'Search' })
    expect(next.className).not.toContain('m4x-tour--leaving')
    expect(onStepChange).toHaveBeenCalledExactlyOnceWith(1)
  })

  it('closes with Skip or Escape, but not with a press outside', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    const { rerender } = render(
      <Tour open onOpenChange={onOpenChange}>
        {steps}
      </Tour>,
    )

    await user.click(document.body)
    expect(onOpenChange).not.toHaveBeenCalled()

    await user.keyboard('{Escape}')
    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false)

    await press('Skip tour')
    expect(onOpenChange).toHaveBeenCalledTimes(2)

    rerender(
      <Tour open={false} onOpenChange={onOpenChange}>
        {steps}
      </Tour>,
    )
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull()
    })
  })

  it('follows a controlled step, in the language of LocaleProvider', async () => {
    const onStepChange = vi.fn()
    render(
      <LocaleProvider locale="es">
        <Tour open step={0} onStepChange={onStepChange}>
          {steps}
        </Tour>
      </LocaleProvider>,
    )

    await press('Siguiente')

    expect(onStepChange).toHaveBeenCalledWith(1)
    expect(getDialog('Welcome')).toBeTruthy()
  })

  it('renders nothing without steps', () => {
    render(<Tour open />)

    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
