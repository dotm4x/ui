import type { Meta, StoryObj } from '@storybook/react-vite'

import { Center } from './center.js'

const meta = {
  title: 'Layout/Center',
  component: Center,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { style: { blockSize: 160, border: '1px dashed gray' }, children: 'In the middle' },
} satisfies Meta<typeof Center>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}
