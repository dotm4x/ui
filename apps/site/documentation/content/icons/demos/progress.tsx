import { Button, LoaderCircle } from '@dotm4x/ui'

export default function Progress() {
  return (
    <Button disabled variant="outline">
      <LoaderCircle animate aria-hidden="true" />
      Saving
    </Button>
  )
}
