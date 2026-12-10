import { Input, Label, Stack } from '@dotm4x/ui'

export default function Default() {
  return (
    <Stack gap={2}>
      <Label htmlFor="label-email">Email address</Label>
      <Input id="label-email" type="email" placeholder="you@example.com" />
    </Stack>
  )
}
