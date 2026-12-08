import { Toolbar } from '@dotm4x/ui'

export default function Demo() {
  return (
    <Toolbar aria-label="History" loopFocus={false} orientation="vertical">
      <Toolbar.Button>Undo</Toolbar.Button>
      <Toolbar.Button disabled focusableWhenDisabled>
        Redo
      </Toolbar.Button>
      <Toolbar.Button disabled focusableWhenDisabled={false}>
        Restore
      </Toolbar.Button>
    </Toolbar>
  )
}
