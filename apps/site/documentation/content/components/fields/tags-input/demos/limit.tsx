import { TagsInput } from '@rayscale/frontier'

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
