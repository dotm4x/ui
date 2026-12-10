import { Inline, Shortcut } from '@dotm4x/ui'

export default function Combination() {
  return (
    <Inline style={{ display: 'inline-flex' }} gap={1} render={<span />}>
      <Shortcut>Ctrl</Shortcut>
      <Shortcut>K</Shortcut>
    </Inline>
  )
}
