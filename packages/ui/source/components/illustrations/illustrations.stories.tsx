import type { Meta, StoryObj } from '@storybook/react-vite'
import type { ReactElement } from 'react'

import { Blueprint } from './blueprint.js'
import { BuildingDrawing } from './drawings/building.js'
import { ComingSoonDrawing } from './drawings/coming-soon.js'
import { NotFoundDrawing } from './drawings/not-found.js'
import { UnavailableDrawing } from './drawings/unavailable.js'
import { Illustration } from './illustration.js'

const meta = {
  title: 'Illustrations/Illustration',
  component: Illustration,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A drawing in a guide frame, with the words that explain it.',
      },
    },
  },
} satisfies Meta<typeof Illustration>

export default meta

type StoryCase = StoryObj<typeof meta>

function story(about: string, drawing: ReactElement, title: string): StoryCase {
  return {
    parameters: { docs: { description: { story: about } } },
    render: (args) => (
      <Illustration {...args}>
        <Illustration.Media>{drawing}</Illustration.Media>
        <Illustration.Title>{title}</Illustration.Title>
      </Illustration>
    ),
  }
}

export const Default: StoryCase = story(
  'A page that is still being built.',
  <BuildingDrawing />,
  'Billing is on the drawing board',
)

export const Soon: StoryCase = story(
  'What is on its way.',
  <ComingSoonDrawing />,
  'Reports are coming soon',
)

export const Unavailable: StoryCase = story(
  'What cannot be reached.',
  <UnavailableDrawing />,
  'We cannot reach the server',
)

export const Missing: StoryCase = story(
  'A page or a record that is not there.',
  <NotFoundDrawing />,
  'This page does not exist',
)

export const Primitive: StoryCase = story(
  'A drawing of your own, made with Blueprint.',
  <Blueprint width={8} height={4} aria-label="A pill">
    <Blueprint.Shape x={0} y={0} width={8} height={4} radius={2} guides points />
    <Blueprint.Dimension from={[0, -0.75]} to={[8, -0.75]} />
  </Blueprint>,
  'Your own drawing',
)
