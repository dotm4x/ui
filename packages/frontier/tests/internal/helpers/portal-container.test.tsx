import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Popover } from '../../../source/components/popover/index.js'
import { portalContainerContext } from '../../../source/internal/helpers/portal-container.js'

describe('portalContainerContext', () => {
  it('renders popups inside the element it provides', async () => {
    const user = userEvent.setup()
    const container = document.body.appendChild(document.createElement('div'))

    render(
      <portalContainerContext.Provider value={container}>
        <Popover>
          <Popover.Trigger>Open</Popover.Trigger>
          <Popover.Content>Inside</Popover.Content>
        </Popover>
      </portalContainerContext.Provider>,
    )
    await user.click(screen.getByRole('button', { name: 'Open' }))

    expect(container).toContainElement(await screen.findByText('Inside'))

    container.remove()
  })
})
