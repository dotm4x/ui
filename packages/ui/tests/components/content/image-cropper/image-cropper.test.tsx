import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef, type ReactElement, useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { getCropArea } from '../../../../source/components/content/image-cropper/helpers/area.js'
import {
  cropImage,
  type ImageCropArea,
  ImageCropper,
} from '../../../../source/components/content/image-cropper/index.js'

/** jsdom loads no pictures, so the test says how large this one is. */
function loadPicture(width: number, height: number): HTMLImageElement {
  const image = screen.getByAltText<HTMLImageElement>('Portrait')
  Object.defineProperty(image, 'naturalWidth', { configurable: true, value: width })
  Object.defineProperty(image, 'naturalHeight', { configurable: true, value: height })
  fireEvent.load(image)

  return image
}

function getFrame(): HTMLElement {
  return screen.getByRole('application', { name: 'Crop area' })
}

describe('getCropArea', () => {
  const image = { height: 600, width: 800 }

  it('takes the largest part with the shape of the frame, from the middle', () => {
    expect(getCropArea(image, 1, 1, null)).toEqual({ height: 600, width: 600, x: 100, y: 0 })
    expect(getCropArea(image, 2, 1, null)).toEqual({ height: 400, width: 800, x: 0, y: 100 })
  })

  it('shrinks with the zoom, and never leaves the picture', () => {
    expect(getCropArea(image, 1, 2, { x: 0, y: 10_000 })).toEqual({
      height: 300,
      width: 300,
      x: 0,
      y: 300,
    })
  })
})

describe('ImageCropper', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('reports the middle of the picture once it loads', () => {
    const onCropChange = vi.fn()
    render(<ImageCropper alt="Portrait" src="a.jpg" onCropChange={onCropChange} />)
    expect(onCropChange).not.toHaveBeenCalled()

    const image = loadPicture(800, 600)

    expect(onCropChange).toHaveBeenCalledExactlyOnceWith({
      height: 600,
      width: 600,
      x: 100,
      y: 0,
    })
    expect(Number.parseFloat(image.style.width)).toBeCloseTo((800 / 600) * 100, 2)
  })

  it('moves and zooms with the keyboard', async () => {
    const user = userEvent.setup()
    const onCropChange = vi.fn()
    const onZoomChange = vi.fn()
    render(
      <ImageCropper
        alt="Portrait"
        src="a.jpg"
        onCropChange={onCropChange}
        onZoomChange={onZoomChange}
      />,
    )
    loadPicture(800, 600)

    getFrame().focus()
    await user.keyboard('{Shift>}{ArrowRight}{/Shift}')
    // The picture moves right, so the frame shows what is further left.
    expect(onCropChange).toHaveBeenLastCalledWith({ height: 600, width: 600, x: 40, y: 0 })

    await user.keyboard('+')
    expect(onZoomChange).toHaveBeenLastCalledWith(1.1)
    expect(onCropChange).toHaveBeenLastCalledWith(expect.objectContaining({ width: 545 }))

    await user.keyboard('---')
    expect(onZoomChange).toHaveBeenLastCalledWith(1)
  })

  it('follows a drag, in pixels of the picture', () => {
    const onCropChange = vi.fn()
    render(<ImageCropper alt="Portrait" src="a.jpg" onCropChange={onCropChange} />)
    loadPicture(800, 600)
    const frame = getFrame()
    Object.defineProperty(frame, 'clientWidth', { value: 300 })
    Object.defineProperty(frame, 'clientHeight', { value: 300 })
    frame.setPointerCapture = vi.fn()
    const send = (type: string, clientX: number): void => {
      const event = new MouseEvent(type, { bubbles: true, button: 0, buttons: 1, clientX })
      Object.defineProperty(event, 'pointerId', { value: 1 })
      fireEvent(frame, event)
    }

    send('pointerdown', 100)
    send('pointermove', 130)
    send('pointerup', 130)
    send('pointermove', 200)

    expect(onCropChange).toHaveBeenLastCalledWith({ height: 600, width: 600, x: 40, y: 0 })
  })

  it('does not loop when its parent keeps the area in state', () => {
    function Example(): ReactElement {
      const [area, setArea] = useState<ImageCropArea | null>(null)

      return (
        <>
          <ImageCropper
            alt="Portrait"
            src="a.jpg"
            onCropChange={(next) => {
              setArea(next)
            }}
          />
          <output>{area?.width}</output>
        </>
      )
    }

    render(<Example />)
    loadPicture(800, 600)

    expect(document.querySelector('output')?.textContent).toBe('600')
  })

  it('stays still while disabled, and can leave out the zoom slider', async () => {
    const user = userEvent.setup()
    const onZoomChange = vi.fn()
    const ref = createRef<HTMLDivElement>()
    const { rerender } = render(
      <ImageCropper ref={ref} disabled alt="Portrait" src="a.jpg" onZoomChange={onZoomChange} />,
    )

    getFrame().focus()
    await user.keyboard('+')
    expect(onZoomChange).not.toHaveBeenCalled()
    expect(screen.getByRole<HTMLInputElement>('slider', { name: 'Zoom' }).disabled).toBe(true)

    rerender(<ImageCropper ref={ref} alt="Portrait" showZoom={false} src="a.jpg" />)
    expect(screen.queryByRole('slider')).toBeNull()
    expect(ref.current?.className).toContain('m4x-image-cropper--rectangle')
  })
})

describe('cropImage', () => {
  it('draws the area at the width asked for', async () => {
    const drawImage = vi.fn()
    const blob = new Blob()
    const getContext = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue({ drawImage } as unknown as ReturnType<HTMLCanvasElement['getContext']>)
    const toBlob = vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation((done) => {
      done(blob)
    })
    const image = new Image()

    await expect(
      cropImage(image, { height: 200, width: 400, x: 10, y: 20 }, { width: 100 }),
    ).resolves.toBe(blob)

    expect(drawImage).toHaveBeenCalledWith(image, 10, 20, 400, 200, 0, 0, 100, 50)
    getContext.mockRestore()
    toBlob.mockRestore()
  })
})
