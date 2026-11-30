import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Button } from '../button/index.js'

import { SignaturePad, signatureToImage, type TSignature } from './index.js'

const meta = {
  title: 'Components/SignaturePad',
  component: SignaturePad,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A pad to sign on with a mouse, a finger, or a pen, with undo and clear.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(30rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: 'Signature',
    description: 'Sign as you would on paper.',
    disabled: false,
    readOnly: false,
    strokeWidth: 8,
  },
  argTypes: {
    strokeWidth: { control: { type: 'range', min: 2, max: 14, step: 1 } },
  },
} satisfies Meta<typeof SignaturePad>

export default meta

type TStory = StoryObj<typeof meta>

export const Default: TStory = {
  parameters: {
    docs: { description: { story: 'An empty pad. Ctrl or Command with Z undoes a stroke.' } },
  },
}

export const Invalid: TStory = {
  args: { error: 'Sign to continue.' },
  parameters: { docs: { description: { story: 'A signature that is still required.' } } },
}

export const Disabled: TStory = {
  args: { disabled: true },
  parameters: { docs: { description: { story: 'A pad that cannot be used yet.' } } },
}

function Download() {
  const [signature, setSignature] = useState<TSignature>([])

  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-3)', justifyItems: 'start' }}>
      <SignaturePad label="Signature" value={signature} onValueChange={setSignature} />
      <Button
        disabled={signature.length === 0}
        onClick={() => {
          void signatureToImage(signature)
            .then((blob) => {
              const link = document.createElement('a')
              link.href = URL.createObjectURL(blob)
              link.download = 'signature.png'
              link.click()
              URL.revokeObjectURL(link.href)
            })
            .catch(() => undefined)
        }}
      >
        Download PNG
      </Button>
    </div>
  )
}

export const Export: TStory = {
  parameters: {
    docs: { description: { story: 'Turns the strokes into a PNG with `signatureToImage`.' } },
  },
  render: () => <Download />,
}
