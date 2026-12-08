import { Label } from '@dotm4x/ui'

export default function Default() {
  return (
    <>
      <Label htmlFor="label-email">Email address</Label>
      <input id="label-email" type="email" placeholder="you@example.com" />
    </>
  )
}
