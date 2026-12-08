import { Menubar } from '@rayscale/frontier'

export default function Submenu() {
  return (
    <Menubar aria-label="Sharing">
      <Menubar.Menu label="File">
        <Menubar.Item>Rename</Menubar.Item>
        <Menubar.Submenu>
          <Menubar.SubmenuTrigger>Share</Menubar.SubmenuTrigger>
          <Menubar.SubmenuContent>
            <Menubar.Item>Email a link</Menubar.Item>
            <Menubar.Item>Copy the link</Menubar.Item>
          </Menubar.SubmenuContent>
        </Menubar.Submenu>
      </Menubar.Menu>
    </Menubar>
  )
}
