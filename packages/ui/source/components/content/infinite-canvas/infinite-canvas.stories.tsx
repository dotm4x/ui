import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from '../../actions/button/index.js'
import { Card } from '../card/index.js'

import { InfiniteCanvas, useInfiniteCanvas } from './index.js'

const meta = {
  title: 'Components/InfiniteCanvas',
  component: InfiniteCanvas,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A surface with no edges, to pan and zoom what is on it.',
      },
    },
  },
} satisfies Meta<typeof InfiniteCanvas>

export default meta

type StoryCase = StoryObj<typeof meta>

const size = { width: '40rem', height: '24rem' }

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Drag with Space or the middle button; Ctrl and the wheel zoom.',
      },
    },
  },
  render: () => (
    <InfiniteCanvas style={size}>
      <InfiniteCanvas.Background />
      <InfiniteCanvas.Content>
        <Card style={{ padding: '2rem' }}>
          <Button>Still a button</Button>
        </Card>
      </InfiniteCanvas.Content>
      <InfiniteCanvas.Controls />
    </InfiniteCanvas>
  ),
}

function Center() {
  const { fit } = useInfiniteCanvas()

  return (
    <Button size="small" variant="ghost" onClick={fit}>
      Center
    </Button>
  )
}

export const OwnControls: StoryCase = {
  parameters: {
    docs: {
      description: { story: 'A grid, and a button of your own that uses the hook.' },
    },
  },
  render: () => (
    <InfiniteCanvas fitOnMount style={size}>
      <InfiniteCanvas.Background variant="grid" />
      <InfiniteCanvas.Content>
        <Card style={{ padding: '2rem', width: '60rem' }}>A wide board</Card>
      </InfiniteCanvas.Content>
      <InfiniteCanvas.Controls position="top-left">
        <Center />
      </InfiniteCanvas.Controls>
    </InfiniteCanvas>
  ),
}
