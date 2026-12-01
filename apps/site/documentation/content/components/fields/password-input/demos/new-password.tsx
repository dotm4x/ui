import { PasswordInput } from '@rayscale/frontier'
import { useState } from 'react'

export default function NewPassword() {
  const [password, setPassword] = useState('')
  const short = password.length > 0 && password.length < 12

  return (
    <PasswordInput
      autoComplete="new-password"
      description="At least 12 characters."
      error={short ? 'Too short.' : undefined}
      label="New password"
      value={password}
      onChange={(event) => {
        setPassword(event.target.value)
      }}
    />
  )
}
