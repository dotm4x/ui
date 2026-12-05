import type { Meta, StoryObj } from '@storybook/react-vite'

import { CodeBlock } from '../code-block/code-block.js'

import { Disclosure } from './disclosure.js'

const meta = {
  title: 'Components/Disclosure',
  component: Disclosure,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (StoryCase) => (
      <div style={{ width: 520 }}>
        <StoryCase />
      </div>
    ),
  ],
  args: {
    title: 'Shipping details',
    children: <p>Ships within two business days.</p>,
  },
} satisfies Meta<typeof Disclosure>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Default: StoryCase = {
  parameters: { docs: { description: { story: 'Shows the default example of the disclosure.' } } },
}

export const OpenByDefault: StoryCase = {
  parameters: {
    docs: { description: { story: 'Shows the open by default example of the disclosure.' } },
  },
  args: {
    defaultOpen: true,
  },
}

export const Disabled: StoryCase = {
  parameters: { docs: { description: { story: 'Shows the disabled example of the disclosure.' } } },
  args: {
    disabled: true,
  },
}

export const WithCode: StoryCase = {
  parameters: {
    docs: { description: { story: 'Shows the with code example of the disclosure.' } },
  },
  args: {
    title: 'SVG markup',
    children: (
      <CodeBlock>
        <CodeBlock.Content>{`<svg viewBox="0 0 24 24">…</svg>`}</CodeBlock.Content>
      </CodeBlock>
    ),
  },
}
