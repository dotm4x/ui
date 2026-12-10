import { SignaturePad, Stack } from '@dotm4x/ui'

export default function Demo() {
  return (
    <Stack style={{ width: 'min(100%, 22rem)' }}>
      <SignaturePad error="Sign before sending." label="Bold stroke" strokeWidth={6} />
      <SignaturePad disabled label="Closed" placeholder="Signing is closed" />
    </Stack>
  )
}
