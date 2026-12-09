import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { getQRCodeShapes } from '../../../../source/components/content/qr-code/helpers/shapes.js'
import { QRCode, qrCodeToSvg } from '../../../../source/components/content/qr-code/index.js'

const link = 'https://example.com'
const count = (path: string) => path.split('M').length - 1

describe('getQRCodeShapes', () => {
  it('leaves the quiet zone around the code', () => {
    const tight = getQRCodeShapes(link, { margin: 0 })

    expect(getQRCodeShapes(link).side).toBe(tight.side + 8)
  })

  it('draws three markers apart from the modules', () => {
    const shapes = getQRCodeShapes(link)

    expect(count(shapes.eyes)).toBe(6)
    expect(count(shapes.pupils)).toBe(3)
  })

  it('rounds corners only in the round variants', () => {
    expect(getQRCodeShapes(link).modules).toContain('a0.5 0.5')
    expect(getQRCodeShapes(link, { variant: 'tiles' }).modules).toContain('a0.3 0.3')
    expect(getQRCodeShapes(link, { variant: 'square' }).modules).not.toContain('a')
  })

  it('clears the middle for a logo, with a stronger correction', () => {
    const plain = getQRCodeShapes(link, { errorCorrection: 'H' })
    const logo = getQRCodeShapes(link, { logo: '/logo.png' })

    expect(logo.side).toBe(plain.side)
    expect(count(logo.modules)).toBeLessThan(count(plain.modules))
    expect(logo.logo?.start).toBeCloseTo(
      logo.side - (logo.logo?.start ?? 0) - (logo.logo?.side ?? 0),
    )
  })
})

describe('QRCode', () => {
  it('is an image named after its value', () => {
    render(<QRCode value={link} size={128} />)

    const code = screen.getByRole('img', { name: `QR code: ${link}` })

    expect(code).toHaveAttribute('width', '128')
    expect(code.querySelector('image')).not.toBeInTheDocument()
  })

  it('takes a name, colors, and a logo', () => {
    render(<QRCode value={link} label="Menu" color="navy" eyeColor="teal" logo="/logo.png" />)

    const code = screen.getByRole('img', { name: 'Menu' })
    const [modules, eyes] = code.querySelectorAll('path')

    expect(modules).toHaveAttribute('fill', 'navy')
    expect(eyes).toHaveAttribute('fill', 'teal')
    expect(code.querySelector('image')).toHaveAttribute('href', '/logo.png')
  })

  it('throws when the value does not fit in a code', () => {
    expect(() => getQRCodeShapes('a'.repeat(4000))).toThrow()
  })
})

describe('qrCodeToSvg', () => {
  it('writes a document whose attributes cannot be broken out of', () => {
    const svg = qrCodeToSvg(link, { color: 'red"><script>', size: 300 })
    const parsed = new DOMParser().parseFromString(svg, 'image/svg+xml')

    expect(parsed.documentElement.getAttribute('width')).toBe('300')
    expect(parsed.querySelector('script')).toBeNull()
    expect(parsed.querySelectorAll('path')).toHaveLength(3)
  })
})
