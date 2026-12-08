import { InputOTP } from '@dotm4x/ui'

export default function WithError() {
  return (
    <InputOTP
      label="Verification code"
      defaultValue="123456"
      error="That code is not right. Try again."
    />
  )
}
