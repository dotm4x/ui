import { RichTextEditor } from '@rayscale/frontier'

export default function Default() {
  return (
    <RichTextEditor
      label="Article"
      defaultValue={'## A new post\n\nType `/` for blocks, or select text to format it.'}
      placeholder="Write something"
    />
  )
}
