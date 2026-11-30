import { TagsInput } from '@rayscale/frontier'

export default function Default() {
  return (
    <TagsInput defaultValue={['design', 'frontend']} label="Topics" placeholder="Add a topic" />
  )
}
