import { TagsInput } from '@rayscale/frontier'
import { useState } from 'react'

export default function Controlled() {
  const [value, setValue] = useState<readonly string[]>(['ana@example.com'])
  const wrong = value.filter((email) => !email.includes('@'))

  return (
    <TagsInput
      error={wrong.length > 0 ? `Not an email: ${wrong.join(', ')}` : undefined}
      label="Invite people"
      placeholder="name@example.com"
      value={value}
      onValueChange={setValue}
    />
  )
}
