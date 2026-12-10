import { Inline, Spinner } from '@dotm4x/ui'

export default function Sizes() {
  return (
    <Inline gap={6}>
      <Spinner size="small" />
      <Spinner size="medium" />
      <Spinner size="large" />
    </Inline>
  )
}
