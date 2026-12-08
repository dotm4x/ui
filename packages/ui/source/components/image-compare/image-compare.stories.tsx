import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { ImageCompare } from './image-compare.js'

/** Draws a landscape of three shapes, so both versions line up. */
function makePicture(sky: string, hill: string, sun: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="${sky}"/><circle cx="860" cy="240" r="120" fill="${sun}"/><path d="M0 620 360 300 640 600 860 440 1200 680V800H0Z" fill="${hill}"/></svg>`

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const day = <img alt="Landscape by day" src={makePicture('#7dd3fc', '#15803d', '#facc15')} />
const night = <img alt="Landscape by night" src={makePicture('#1e1b4b', '#052e16', '#e2e8f0')} />

function ControlledExample(): ReactElement {
  const [position, setPosition] = useState(30)

  return (
    <>
      <ImageCompare after={night} before={day} position={position} onPositionChange={setPosition} />
      <p>{Math.round(position)}% day</p>
    </>
  )
}

const meta = {
  title: 'Components/ImageCompare',
  component: ImageCompare,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Two pictures of the same thing, laid over each other, with a divider that people drag.',
      },
    },
  },
  args: { after: night, before: day },
  argTypes: { after: { control: false }, before: { control: false } },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(32rem, 100%)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ImageCompare>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}

export const Vertical: StoryCase = {
  parameters: {
    docs: { description: { story: 'The line lies flat and moves up and down.' } },
  },
  args: { orientation: 'vertical' },
}

export const Controlled: StoryCase = { render: () => <ControlledExample /> }

export const Disabled: StoryCase = { args: { defaultPosition: 70, disabled: true } }
