import type { Meta, StoryObj } from '@storybook/react-vite'
import { type ReactElement, useState } from 'react'

import { RichTextEditor, type RichTextEditorProps } from './index.js'

const article = `# Notes from the workshop

Write **bold**, *italic*, or ~~struck~~ text, \`code\`, and [links](https://example.com).
Type \`/\` for blocks, or Markdown such as \`## \` and \`- \`.

## To do

- [x] Draft the article
- [ ] Publish it

> A quote to remember.

| Material | Price |
| --- | --- |
| Oak | 40 |
| Pine | 25 |

---

\`\`\`
const readers = 100
\`\`\``

/** The editor beside the document it reports. */
function Preview(args: RichTextEditorProps): ReactElement {
  const [value, setValue] = useState(args.defaultValue ?? '')

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <RichTextEditor {...args} onValueChange={setValue} />
      <details>
        <summary>Value</summary>
        <pre style={{ whiteSpace: 'pre-wrap' }}>{value}</pre>
      </details>
    </div>
  )
}

const meta = {
  title: 'Components/RichTextEditor',
  component: RichTextEditor,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'An editor of formatted text that reads and writes Markdown, HTML, or JSON, built on Lexical.',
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
  args: { label: 'Article', placeholder: 'Write something, or type / for blocks' },
  argTypes: { format: { control: 'inline-radio', options: ['markdown', 'html', 'json'] } },
  render: (args) => <Preview key={args.format} {...args} />,
} satisfies Meta<typeof RichTextEditor>

export default meta

type StoryCase = StoryObj<typeof meta>

export const Markdown: StoryCase = {
  args: { defaultValue: article, format: 'markdown' },
  parameters: {
    docs: { description: { story: 'The format for a blog: the value is Markdown.' } },
  },
}

export const Html: StoryCase = {
  args: {
    format: 'html',
    defaultValue: '<h2>In HTML</h2><p>Underline, <u>like this</u>, colors, and alignment.</p>',
  },
  parameters: {
    docs: { description: { story: 'HTML also keeps underline, colors, and alignment.' } },
  },
}

export const ImageUpload: StoryCase = {
  args: {
    // A real app sends the file to its server and answers with the public address.
    onImageUpload: (file) => Promise.resolve(URL.createObjectURL(file)),
  },
  parameters: {
    docs: { description: { story: 'With `onImageUpload` the image control takes files.' } },
  },
}

export const ChosenParts: StoryCase = {
  args: { label: 'Comment', placeholder: 'Add a comment' },
  parameters: {
    docs: { description: { story: 'A small editor, with only some parts and controls.' } },
  },
  render: (args) => (
    <RichTextEditor {...args}>
      <RichTextEditor.Content />
      <RichTextEditor.Toolbar>
        <RichTextEditor.Marks />
        <RichTextEditor.Link />
        <RichTextEditor.Emoji />
      </RichTextEditor.Toolbar>
      <RichTextEditor.BubbleMenu />
    </RichTextEditor>
  ),
}

export const ReadOnly: StoryCase = {
  args: { defaultValue: article, readOnly: true },
  parameters: { docs: { description: { story: 'The document can be read, not changed.' } } },
}
