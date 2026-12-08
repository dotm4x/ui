import { Button, Spinner } from '@dotm4x/ui'

export default function InButton() {
  return (
    <Button disabled>
      <Spinner size="small" label="Saving" />
      Saving
    </Button>
  )
}
