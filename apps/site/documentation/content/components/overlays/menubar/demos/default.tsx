import { Menubar, Shortcut } from '@rayscale/frontier'

export default function Default() {
  return (
    <Menubar aria-label="Editor">
      <Menubar.Menu label="File">
        <Menubar.Item>
          New file
          <Shortcut>⌘N</Shortcut>
        </Menubar.Item>
        <Menubar.Item>
          Open
          <Shortcut>⌘O</Shortcut>
        </Menubar.Item>
        <Menubar.Separator />
        <Menubar.Item>
          Print
          <Shortcut>⌘P</Shortcut>
        </Menubar.Item>
      </Menubar.Menu>
      <Menubar.Menu label="Edit">
        <Menubar.Item>
          Undo
          <Shortcut>⌘Z</Shortcut>
        </Menubar.Item>
        <Menubar.Item>Redo</Menubar.Item>
        <Menubar.Separator />
        <Menubar.Item>Cut</Menubar.Item>
        <Menubar.Item>Copy</Menubar.Item>
        <Menubar.Item>Paste</Menubar.Item>
        <Menubar.Item>Select all</Menubar.Item>
      </Menubar.Menu>
      <Menubar.Menu label="Help">
        <Menubar.Item>Documentation</Menubar.Item>
        <Menubar.Item>Report a problem</Menubar.Item>
      </Menubar.Menu>
    </Menubar>
  )
}
