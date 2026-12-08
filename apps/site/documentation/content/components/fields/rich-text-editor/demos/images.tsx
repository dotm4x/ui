import { RichTextEditor } from '@dotm4x/ui'

export default function Demo() {
  return (
    <RichTextEditor
      label="Post"
      name="post"
      placeholder="Insert an image from the toolbar"
      onImageUpload={(file) => Promise.resolve(URL.createObjectURL(file))}
    />
  )
}
