import { InputOTP } from '@dotm4x/ui'

export default function WithDescription() {
  return (
    <InputOTP
      label="Verification code"
      description="Enter the 6-digit code sent by email."
      autoComplete="one-time-code"
    />
  )
}
