import { TagsInput } from '@dotm4x/ui'

export default function Default() {
  return (
    <TagsInput defaultValue={['design', 'frontend']} label="Topics" placeholder="Add a topic" />
  )
}
