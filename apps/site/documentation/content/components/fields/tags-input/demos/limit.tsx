import { TagsInput } from '@dotm4x/ui'

export default function Limit() {
  return (
    <TagsInput
      defaultValue={['news']}
      description="Up to three topics."
      label="Topics"
      max={3}
      placeholder="Add a topic"
    />
  )
}
