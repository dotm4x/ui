import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, describe, expect, it, vi } from 'vitest'

import {
  type Signature,
  SignaturePad,
  signatureToSvg,
} from '../../../../source/components/fields/signature-pad/index.js'

const signature: Signature = [
  [
    [10, 10, 0.5],
    [60, 40, 0.5],
  ],
]

function draw(pointerId = 1) {
  const surface = screen.getByRole('img')

  fireEvent.pointerDown(surface, { pointerId, button: 0, clientX: 10, clientY: 10 })
  fireEvent.pointerMove(surface, { pointerId, clientX: 80, clientY: 30 })
  fireEvent.pointerUp(surface, { pointerId })
}

describe('SignaturePad', () => {
  beforeAll(() => {
    // jsdom has no pointer capture.
    Element.prototype.setPointerCapture = vi.fn()
  })

  it('adds a stroke for each drag and removes them', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(<SignaturePad label="Signature" onValueChange={onValueChange} />)

    expect(screen.getByRole('img', { name: 'No signature yet' })).toBeInTheDocument()

    draw()
    draw(2)

    expect(screen.getByRole('img', { name: 'Signature drawn' }).children).toHaveLength(2)
    expect(screen.queryByText('Sign here')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Undo last stroke' }))

    expect(screen.getByRole('img').children).toHaveLength(1)

    await user.click(screen.getByRole('button', { name: 'Clear signature' }))

    expect(screen.getByText('Sign here')).toBeInTheDocument()
    expect(onValueChange.mock.calls.at(-1)).toEqual([[]])
  })

  it('undoes with the keyboard', () => {
    render(<SignaturePad label="Signature" defaultValue={signature} />)

    fireEvent.keyDown(screen.getByRole('group', { name: 'Signature' }), {
      key: 'z',
      ctrlKey: true,
    })

    expect(screen.getByRole('img', { name: 'No signature yet' })).toBeInTheDocument()
  })

  it('takes the focus when drawing, so the keyboard can undo the stroke', () => {
    render(<SignaturePad label="Signature" />)

    draw()

    const pad = screen.getByRole('group', { name: 'Signature' })
    expect(pad).toHaveFocus()

    fireEvent.keyDown(pad, { key: 'Z', metaKey: true })

    expect(screen.getByRole('img', { name: 'No signature yet' })).toBeInTheDocument()
  })

  it('keeps a controlled value until the parent changes it', () => {
    const onValueChange = vi.fn()
    render(<SignaturePad value={signature} onValueChange={onValueChange} />)

    draw()

    expect(screen.getByRole('img').children).toHaveLength(1)
    expect(onValueChange).toHaveBeenCalledTimes(1)
  })

  it.each(['disabled', 'readOnly'] as const)('does not draw when %s', (state) => {
    const onValueChange = vi.fn()
    render(<SignaturePad {...{ [state]: true }} onValueChange={onValueChange} />)

    draw()

    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('submits the signature as an SVG, or nothing', () => {
    const { container } = render(<SignaturePad name="signature" />)
    const input = () => container.querySelector('input[name="signature"]')

    expect(input()).toHaveValue('')

    draw()

    expect(input()?.getAttribute('value')).toMatch(/^data:image\/svg\+xml/)
  })

  it('shows the error and describes the pad with it', () => {
    render(<SignaturePad label="Signature" error="Sign to continue" />)

    expect(screen.getByRole('group')).toHaveAccessibleDescription('Sign to continue')
  })
})

describe('signatureToSvg', () => {
  it('draws one path for each stroke in the chosen color', () => {
    const svg = signatureToSvg([...signature, ...signature], { color: '#123456"><script>' })

    expect(svg.match(/<path d="M /g)).toHaveLength(2)
    expect(svg).toContain('fill="#123456script"')
  })
})
