import { Button } from '@dotm4x/ui'

export default function AsLink() {
  return (
    <Button render={<a href="#installation" />} variant="outline">
      Read the installation guide
    </Button>
  )
}
