import type { Meta, StoryObj } from '@storybook/react-vite'

import { VoiceRecorder } from './index.js'

const meta = {
  title: 'Components/VoiceRecorder',
  component: VoiceRecorder,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Records a voice note with a live waveform, which can be paused, and plays it back before it is used.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(28rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
  args: { disabled: false },
} satisfies Meta<typeof VoiceRecorder>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: { description: { story: 'The browser asks for the microphone on the first press.' } },
  },
}

export const Limited: StoryCase = {
  args: { maxDuration: 10 },
  parameters: { docs: { description: { story: 'It finishes on its own after ten seconds.' } } },
}
