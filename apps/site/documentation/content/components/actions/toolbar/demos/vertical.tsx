import { Toolbar } from '@dotm4x/ui'

export default function Vertical() {
  return (
    <Toolbar aria-label="Drawing" orientation="vertical">
      <Toolbar.Button>Select</Toolbar.Button>
      <Toolbar.Button>Draw</Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Button>Erase</Toolbar.Button>
    </Toolbar>
  )
}
