import { InputOTP, Stack } from '@dotm4x/ui'

export default function Disabled() {
  return (
    <Stack gap={6}>
      <InputOTP label="Disabled" defaultValue="123" disabled />
      <InputOTP label="Read only" defaultValue="123456" readOnly />
    </Stack>
  )
}
