import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, describe, expect, it, vi } from 'vitest'

import { getFlight } from '../../../../source/components/content/model-viewer/helpers/flight.js'
import { ModelViewer } from '../../../../source/components/content/model-viewer/index.js'

vi.mock('@google/model-viewer', () => ({}))

function viewer() {
  const element = document.querySelector('model-viewer')

  if (!element) {
    throw new Error('No model viewer.')
  }

  return element as HTMLElement & { availableVariants?: string[]; zoom?: (steps: number) => void }
}

describe('ModelViewer', () => {
  const showModal = vi.fn()

  beforeAll(() => {
    // jsdom has dialogs without their methods.
    HTMLDialogElement.prototype.show = vi.fn()
    HTMLDialogElement.prototype.showModal = showModal
    HTMLDialogElement.prototype.close = vi.fn()
  })

  it('passes the model to the viewer and shows how it loads', () => {
    render(<ModelViewer src="/chair.glb" alt="Oak chair" autoRotate ar />)

    expect(screen.getByRole('group', { name: 'Oak chair' })).toBeInTheDocument()
    expect(viewer()).toHaveAttribute('src', '/chair.glb')
    expect(viewer()).toHaveAttribute('camera-controls')
    expect(viewer()).toHaveAttribute('auto-rotate')
    expect(viewer()).toHaveAttribute('ar')
    expect(screen.getByRole('button', { name: 'View in your space' })).toHaveAttribute(
      'slot',
      'ar-button',
    )
    expect(screen.getByRole('progressbar', { name: 'Loading the model' })).toBeInTheDocument()
  })

  it('offers its controls and variants once loaded', async () => {
    const user = userEvent.setup()
    const onLoad = vi.fn()
    const onMaterialVariantChange = vi.fn()
    render(
      <ModelViewer
        src="/shoe.glb"
        alt="Shoe"
        onLoad={onLoad}
        onMaterialVariantChange={onMaterialVariantChange}
      />,
    )
    const zoom = vi.fn()
    viewer().zoom = zoom
    viewer().availableVariants = ['Red', 'Blue']

    fireEvent(viewer(), new Event('load'))

    expect(onLoad).toHaveBeenCalled()
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Zoom in' }))
    await user.click(screen.getByRole('radio', { name: 'Blue' }))

    expect(zoom).toHaveBeenCalledWith(3)
    expect(onMaterialVariantChange).toHaveBeenCalledWith('Blue')
    expect(viewer()).toHaveAttribute('variant-name', 'Blue')
  })

  it('opens and closes the full view', async () => {
    const user = userEvent.setup()
    render(<ModelViewer src="/chair.glb" alt="Chair" />)
    fireEvent(viewer(), new Event('load'))

    await user.click(screen.getByRole('button', { name: 'Open full view' }))

    expect(showModal).toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Close full view' }))

    expect(screen.getByRole('button', { name: 'Open full view' })).toHaveFocus()
  })

  it('closes the full view with a click beside the model, not on it or after a drag', async () => {
    const user = userEvent.setup()
    render(<ModelViewer src="/chair.glb" alt="Chair" />)
    const hit = vi.fn<() => object | null>(() => ({}))
    Object.assign(viewer(), { positionAndNormalFromPoint: hit })
    fireEvent(viewer(), new Event('load'))
    await user.click(screen.getByRole('button', { name: 'Open full view' }))

    fireEvent.click(viewer())

    expect(screen.getByRole('button', { name: 'Close full view' })).toBeInTheDocument()

    hit.mockReturnValue(null)
    fireEvent.pointerDown(viewer(), { clientX: 0, clientY: 0 })
    fireEvent.click(viewer(), { clientX: 80, clientY: 0 })

    expect(screen.getByRole('button', { name: 'Close full view' })).toBeInTheDocument()

    fireEvent.pointerDown(viewer(), { clientX: 5, clientY: 5 })
    fireEvent.click(viewer(), { clientX: 5, clientY: 5 })

    expect(await screen.findByRole('button', { name: 'Open full view' })).toBeInTheDocument()
  })

  it('shows only the model when plain, and opens it with a click', async () => {
    const user = userEvent.setup()
    render(<ModelViewer appearance="plain" src="/shoe.glb" alt="Shoe" />)
    viewer().availableVariants = ['Red', 'Blue']
    fireEvent(viewer(), new Event('load'))

    expect(screen.queryByRole('button', { name: 'Zoom in' })).not.toBeInTheDocument()
    expect(screen.queryByRole('radio')).not.toBeInTheDocument()
    expect(viewer()).toHaveAttribute('disable-zoom')
    expect(viewer()).toHaveAttribute('interaction-prompt', 'none')
    // The keyboard keeps a way in.
    expect(screen.getByRole('button', { name: 'Open full view' })).toBeInTheDocument()

    fireEvent.pointerDown(viewer(), { clientX: 0, clientY: 0 })
    fireEvent.click(viewer(), { clientX: 60, clientY: 0 })

    expect(screen.queryByRole('button', { name: 'Close full view' })).not.toBeInTheDocument()

    await user.click(viewer())

    expect(screen.getByRole('button', { name: 'Close full view' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Zoom in' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Blue' })).toBeInTheDocument()
    expect(viewer()).not.toHaveAttribute('disable-zoom')
  })

  // A tap recentres the camera of the viewer, which moved the model under the opening click.
  it('keeps a tap from moving the camera where a click opens or closes the view', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<ModelViewer src="/chair.glb" alt="Chair" />)
    fireEvent(viewer(), new Event('load'))

    expect(viewer()).not.toHaveAttribute('disable-tap')

    await user.click(screen.getByRole('button', { name: 'Open full view' }))

    expect(viewer()).toHaveAttribute('disable-tap')

    unmount()
    render(<ModelViewer appearance="plain" src="/shoe.glb" alt="Shoe" />)

    expect(viewer()).toHaveAttribute('disable-tap')
  })

  it('covers the model with a picture while it opens and while it flies back', async () => {
    const user = userEvent.setup()
    URL.createObjectURL = vi.fn(() => 'blob:picture')
    const revoke = vi.fn()
    URL.revokeObjectURL = revoke
    HTMLImageElement.prototype.decode = vi.fn(() => Promise.resolve())
    render(<ModelViewer src="/chair.glb" alt="Chair" />)
    const toBlob = vi.fn(() => Promise.resolve(new Blob()))
    Object.assign(viewer(), { toBlob })
    fireEvent(viewer(), new Event('load'))

    await user.click(screen.getByRole('button', { name: 'Open full view' }))

    await vi.waitFor(() => {
      expect(revoke).toHaveBeenCalledTimes(1)
    })
    expect(viewer().style.opacity).toBe('')

    await user.click(screen.getByRole('button', { name: 'Close full view' }))

    await vi.waitFor(() => {
      expect(revoke).toHaveBeenCalledTimes(2)
    })
    expect(toBlob).toHaveBeenCalledTimes(2)
    expect(document.querySelector('.m4x-model-viewer__picture')).not.toBeInTheDocument()
    expect(viewer().style.opacity).toBe('')
  })

  it('flies between two places keeping the proportions', () => {
    const from = new DOMRect(0, 0, 400, 300)
    const to = new DOMRect(0, 0, 800, 600)

    expect(getFlight(from, to)).toBe('translate(-200px, -150px) scale(0.5)')
    expect(getFlight(from, new DOMRect())).toBe('none')
    // A narrow box fits a square model by its width.
    expect(getFlight(new DOMRect(0, 0, 100, 300), new DOMRect(0, 0, 400, 300), 1)).toContain(
      'scale(0.3333333333333333)',
    )
  })

  it('says when the model cannot be shown, and tries a new one', () => {
    const onError = vi.fn()
    const { rerender } = render(<ModelViewer src="/bad.glb" alt="Bad" onError={onError} />)

    act(() => {
      viewer().dispatchEvent(new Event('error'))
    })

    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(onError).toHaveBeenCalled()

    rerender(<ModelViewer src="/good.glb" alt="Good" />)

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('places hotspots on the model and opens what they say', async () => {
    const user = userEvent.setup()
    render(
      <ModelViewer src="/chair.glb" alt="Chair">
        <ModelViewer.Hotspot label="Seat" position="0 1 0" normal="0 1 0">
          Solid oak
        </ModelViewer.Hotspot>
      </ModelViewer>,
    )
    const point = screen.getByRole('button', { name: 'Seat' })

    expect(point.parentElement).toBe(viewer())
    expect(point.getAttribute('slot')).toMatch(/^hotspot-/)
    expect(point).toHaveAttribute('data-position', '0 1 0')

    await user.click(point)

    expect(await screen.findByText('Solid oak')).toBeInTheDocument()
  })
})
