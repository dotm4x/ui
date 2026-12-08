import type { Meta, StoryObj } from '@storybook/react-vite'

import { AudioPlayer } from './index.js'

const episode = 'https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/audio.m4a'
const artwork =
  'https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/thumbnail.webp?time=20&width=160&height=160&fit_mode=smartcrop'

const meta = {
  title: 'Components/AudioPlayer',
  component: AudioPlayer,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Plays audio with a waveform that seeks, speeds, a playlist, keyboard keys, and the system media controls. Use it as is, or compose your own from its parts.',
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
  args: {
    src: episode,
    title: 'Tears of Steel',
    artist: 'Blender Foundation',
    artwork,
    variant: 'waveform',
    seekSeconds: 10,
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['waveform', 'bar'] },
    seekSeconds: { control: 'number' },
  },
} satisfies Meta<typeof AudioPlayer>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: { description: { story: 'A waveform to seek in, with cover, speeds, and volume.' } },
  },
}

export const Playlist: StoryCase = {
  parameters: {
    docs: {
      description: { story: 'Several tracks, which follow one another and can be picked.' },
    },
  },
  render: () => (
    <AudioPlayer
      tracks={[
        { src: episode, title: 'Opening', artist: 'Blender Foundation', artwork },
        { src: `${episode}?track=2`, title: 'The bridge', artist: 'Blender Foundation' },
        { src: `${episode}?track=3`, title: 'Credits', artist: 'Blender Foundation' },
      ]}
    />
  ),
}

export const Bar: StoryCase = {
  args: { variant: 'bar' },
  parameters: {
    docs: {
      description: { story: 'A plain seek bar, which does not need to read the whole file.' },
    },
  },
}

export const Composed: StoryCase = {
  parameters: {
    docs: { description: { story: 'Only the parts you choose, in your order.' } },
  },
  render: () => (
    <AudioPlayer.Root title="Voice note">
      <AudioPlayer.Media src={episode} />
      <AudioPlayer.Controls>
        <AudioPlayer.PlayButton variant="primary" />
        <div style={{ flex: 1 }}>
          <AudioPlayer.Waveform height={32} />
        </div>
        <AudioPlayer.Time />
        <AudioPlayer.SpeedMenu />
      </AudioPlayer.Controls>
    </AudioPlayer.Root>
  ),
}
