import { Input, Label } from '@dotm4x/ui'

export default function Default() {
  return (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-2)' }}>
      <Label htmlFor="label-email">Email address</Label>
      <Input id="label-email" type="email" placeholder="you@example.com" />
    </div>
  )
}
