import { RichTextEditor } from '@dotm4x/ui'

export default function Default() {
  return (
    <RichTextEditor
      label="Article"
      defaultValue={'## A new post\n\nType `/` for blocks, or select text to format it.'}
      placeholder="Write something"
    />
  )
}
