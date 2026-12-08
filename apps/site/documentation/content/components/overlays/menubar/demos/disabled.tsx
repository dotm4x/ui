import { Menubar } from '@rayscale/frontier'

export default function Disabled() {
  return (
    <Menubar aria-label="Editor">
      <Menubar.Menu label="Edit">
        <Menubar.Item>Copy</Menubar.Item>
        <Menubar.Item disabled>Paste</Menubar.Item>
      </Menubar.Menu>
      <Menubar.Menu label="Format" disabled>
        <Menubar.Item>Bold</Menubar.Item>
      </Menubar.Menu>
    </Menubar>
  )
}
