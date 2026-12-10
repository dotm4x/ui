import { PhoneInput, Stack } from '@dotm4x/ui'

export default function Demo() {
  return (
    <Stack style={{ width: 'min(100%, 22rem)' }}>
      <PhoneInput defaultValue="+5255" error="Enter the whole number." label="Phone" />
      <PhoneInput readOnly defaultValue="+525512345678" label="Account phone" />
      <PhoneInput disabled label="Fax" />
    </Stack>
  )
}
