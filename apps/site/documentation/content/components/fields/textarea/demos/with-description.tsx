import { Textarea } from '@dotm4x/ui'

export default function WithDescription() {
  return (
    <Textarea
      label="Bio"
      description="A few sentences. They appear on the profile."
      placeholder="I design and build…"
    />
  )
}
