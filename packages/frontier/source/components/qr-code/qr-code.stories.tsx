import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from '../button/index.js'

import { QRCode, qrCodeToImage } from './index.js'

const logo = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#171717"/><path d="M22 16h22v8H31v6h11v8H31v10h-9z" fill="#fff"/></svg>')}`
const link = 'https://github.com/rayscale/frontier'

const meta = {
  title: 'Components/QRCode',
  component: QRCode,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A QR code with round modules, corner markers, colors, and a logo.',
      },
    },
  },
  args: { value: link, size: 224, variant: 'rounded', margin: 4 },
  argTypes: {
    variant: { control: 'inline-radio', options: ['rounded', 'tiles', 'square'] },
    eyeVariant: { control: 'inline-radio', options: ['rounded', 'circle', 'square'] },
    errorCorrection: { control: 'inline-radio', options: ['L', 'M', 'Q', 'H'] },
    color: { control: 'color' },
    background: { control: 'color' },
  },
} satisfies Meta<typeof QRCode>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: { docs: { description: { story: 'Round modules that join into shapes.' } } },
}

export const Variants: StoryCase = {
  parameters: { docs: { description: { story: 'Rounded, tiles, and square.' } } },
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--frontier-spacing-5)' }}>
      <QRCode {...args} variant="rounded" size={192} />
      <QRCode {...args} variant="tiles" size={192} />
      <QRCode {...args} variant="square" size={192} />
    </div>
  ),
}

export const Logo: StoryCase = {
  args: { logo },
  parameters: {
    docs: { description: { story: 'A logo in the middle, with the strongest correction.' } },
  },
}

export const Colors: StoryCase = {
  args: { color: '#1e3a8a', eyeColor: '#7c3aed', eyeVariant: 'circle' },
  parameters: { docs: { description: { story: 'Dark colors that scanners can still read.' } } },
}

export const Download: StoryCase = {
  args: { logo },
  parameters: {
    docs: { description: { story: 'Saves the code as a PNG with `qrCodeToImage`.' } },
  },
  render: (args) => (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-3)', justifyItems: 'center' }}>
      <QRCode {...args} />
      <Button
        onClick={() => {
          void qrCodeToImage(args.value, { logo })
            .then((blob) => {
              const anchor = document.createElement('a')
              anchor.href = URL.createObjectURL(blob)
              anchor.download = 'qr-code.png'
              anchor.click()
              URL.revokeObjectURL(anchor.href)
            })
            .catch(() => undefined)
        }}
      >
        Download PNG
      </Button>
    </div>
  ),
}
