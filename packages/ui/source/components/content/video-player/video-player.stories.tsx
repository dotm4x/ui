import type { Meta, StoryObj } from '@storybook/react-vite'

import { VideoPlayer } from './index.js'

const video = 'https://stream.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/highest.mp4'
const poster =
  'https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/thumbnail.webp?time=20'
const thumbnails =
  'https://image.mux.com/BV3YZtogl89mg9VcNBhhnHm02Y34zI1nlMuMQfAbl3dM/storyboard.vtt'

function vtt(cues: string) {
  return `data:text/vtt;charset=utf-8,${encodeURIComponent(`WEBVTT\n\n${cues}`)}`
}

const chapters = vtt(
  '00:00.000 --> 00:10.000\nThe table\n\n00:10.000 --> 00:22.000\nThe launch\n\n00:22.000 --> 00:35.000\nThe score',
)
const captions = vtt(
  '00:00.000 --> 00:06.000\nCaptions come from a track element.\n\n00:06.000 --> 00:20.000\nThey move above the controls.',
)

const meta = {
  title: 'Components/VideoPlayer',
  component: VideoPlayer,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Plays video with chapters, thumbnails, captions, quality, speeds, picture in picture, full screen, and casting. Use it as is, or compose your own from its parts.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ inlineSize: 'min(48rem, 90vw)' }}>
        <Story />
      </div>
    ),
  ],
  args: {
    src: video,
    poster,
    title: 'Tears of Steel',
    artist: 'Blender Foundation',
    seekSeconds: 10,
  },
  argTypes: { seekSeconds: { control: 'number' } },
} satisfies Meta<typeof VideoPlayer>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: {
    docs: {
      description: { story: 'A video with its poster and the controls over the picture.' },
    },
  },
}

export const Chapters: StoryCase = {
  parameters: {
    docs: {
      description: {
        story: 'Tracks add captions, chapters on the seek bar, and thumbnails under the pointer.',
      },
    },
  },
  render: (args) => (
    <VideoPlayer {...args} crossOrigin="anonymous">
      <track kind="captions" src={captions} srcLang="en" label="English" />
      <track kind="chapters" src={chapters} default />
      <track kind="metadata" label="thumbnails" src={thumbnails} default />
    </VideoPlayer>
  ),
}

export const Composed: StoryCase = {
  parameters: {
    docs: { description: { story: 'Only the parts you choose, in your order.' } },
  },
  render: () => (
    <VideoPlayer.Root title="Trailer">
      <VideoPlayer.Media src={video} poster={poster} />
      <VideoPlayer.Overlay />
      <VideoPlayer.Status />
      <VideoPlayer.Controls>
        <VideoPlayer.TimeSlider />
        <VideoPlayer.PlayButton />
        <VideoPlayer.FullscreenButton />
      </VideoPlayer.Controls>
    </VideoPlayer.Root>
  ),
}
