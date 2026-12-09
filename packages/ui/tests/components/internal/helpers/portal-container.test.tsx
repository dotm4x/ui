import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { portalContainerContext } from '../../../../source/components/internal/helpers/portal-container.js'
import { Popover } from '../../../../source/components/overlays/popover/index.js'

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
