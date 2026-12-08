import { Button } from '@dotm4x/ui'

export default function Disabled() {
  return (
    <>
      <Button disabled>Primary</Button>
      <Button disabled variant="secondary">
        Secondary
      </Button>
      <Button disabled variant="outline">
        Outline
      </Button>
    </>
  )
}
