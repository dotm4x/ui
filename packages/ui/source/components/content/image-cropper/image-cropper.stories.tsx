import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useEffect, useState } from 'react'

import { Button } from '../../actions/button/button.js'

import { ImageCropper } from './image-cropper.js'
import { cropImage, type ImageCropArea } from './index.js'

/** Draws a landscape of three shapes, so that moving and zooming are easy to see. */
function makePicture(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="#7dd3fc"/><circle cx="860" cy="240" r="120" fill="#facc15"/><path d="M0 620 360 300 640 600 860 440 1200 680V800H0Z" fill="#15803d"/></svg>`

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const picture = makePicture()

function ResultExample(): ReactElement {
  const [area, setArea] = useState<ImageCropArea | null>(null)
  const [result, setResult] = useState<string | null>(null)

  // The address of the old result is let go when a new one takes its place.
  useEffect(
    () => () => {
      if (result !== null) {
        URL.revokeObjectURL(result)
      }
    },
    [result],
  )

  return (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-3)' }}>
      <ImageCropper alt="Landscape" shape="circle" src={picture} onCropChange={setArea} />
      <Button
        disabled={area === null}
        onClick={() => {
          if (area !== null) {
            void cropImage(picture, area, { width: 256 }).then(
              (blob) => {
                setResult(URL.createObjectURL(blob))
              },
              () => {
                setResult(null)
              },
            )
          }
        }}
      >
        Cut
      </Button>
      {result && <img alt="Result" src={result} style={{ borderRadius: '50%', width: '8rem' }} />}
    </div>
  )
}

const meta = {
  title: 'Components/ImageCropper',
  component: ImageCropper,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A frame where people move and zoom a picture to choose the part to keep. `cropImage` cuts it out.',
      },
    },
  },
  args: { alt: 'Landscape', src: picture },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(22rem, 100%)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ImageCropper>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}

export const Wide: StoryCase = { args: { aspect: 16 / 9 } }

export const Circle: StoryCase = { args: { shape: 'circle' } }

export const Result: StoryCase = { render: () => <ResultExample /> }

export const Disabled: StoryCase = { args: { disabled: true } }
