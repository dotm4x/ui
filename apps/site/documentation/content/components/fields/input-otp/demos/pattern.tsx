import { InputOTP } from '@dotm4x/ui'

export default function Pattern() {
  return (
    <InputOTP
      label="Recovery code"
      length={8}
      groups={[4, 4]}
      pattern="^[a-zA-Z0-9]+$"
      inputMode="text"
    />
  )
}
