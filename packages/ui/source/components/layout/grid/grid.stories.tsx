import type { Meta, StoryObj } from '@storybook/react-vite'

import { Grid } from './grid.js'

const meta = {
  title: 'Layout/Grid',
  component: Grid,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: {
    columns: 3,
    children: [<div key="a">One</div>, <div key="b">Two</div>, <div key="c">Three</div>],
  },
} satisfies Meta<typeof Grid>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {}
