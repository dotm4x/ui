import type { Meta, StoryObj } from '@storybook/react-vite'

import { ModelViewer } from './index.js'

const astronaut = 'https://modelviewer.dev/shared-assets/models/Astronaut.glb'
const shoe =
  'https://modelviewer.dev/shared-assets/models/glTF-Sample-Assets/Models/MaterialsVariantsShoe/glTF-Binary/MaterialsVariantsShoe.glb'

const meta = {
  title: 'Components/ModelViewer',
  component: ModelViewer,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A 3D model people turn, zoom, and open in full view, with hotspots, material variants, and AR.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(40rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
  args: { src: astronaut, alt: 'An astronaut', autoRotate: false, ar: true },
  argTypes: { appearance: { control: 'inline-radio', options: ['surface', 'plain'] } },
} satisfies Meta<typeof ModelViewer>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: { description: { story: 'Drag to turn it; the wheel or two fingers zoom.' } },
  },
}

export const Variants: StoryCase = {
  args: { src: shoe, alt: 'A sneaker', autoRotate: true, ar: false },
  parameters: {
    docs: { description: { story: 'The materials that the model brings, to pick from.' } },
  },
}

export const Hotspots: StoryCase = {
  parameters: {
    docs: { description: { story: 'Points on the model that explain it.' } },
  },
  render: (args) => (
    <ModelViewer {...args}>
      <ModelViewer.Hotspot label="Visor" position="0 1.65 0.35" normal="0 0 1">
        Keeps the glare out.
      </ModelViewer.Hotspot>
      <ModelViewer.Hotspot label="Backpack" position="0 1.3 -0.45" normal="0 0 -1">
        Carries the air.
      </ModelViewer.Hotspot>
    </ModelViewer>
  ),
}

export const Showcase: StoryCase = {
  args: { src: shoe, alt: 'A sneaker', appearance: 'plain', autoRotate: true, ar: false },
  parameters: {
    docs: {
      description: {
        story:
          'Only the model, as in a shop. Drag to turn it; a click opens the full view with its materials.',
      },
    },
  },
}
