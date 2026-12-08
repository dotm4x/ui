import { Copy, Download, FileText, Menubar, Trash } from '@rayscale/frontier'

export default function Groups() {
  return (
    <Menubar aria-label="Document">
      <Menubar.Menu label="Document">
        <Menubar.Group>
          <Menubar.GroupLabel>Export</Menubar.GroupLabel>
          <Menubar.Item>
            <FileText />
            As Markdown
          </Menubar.Item>
          <Menubar.Item>
            <Download />
            As PDF
          </Menubar.Item>
        </Menubar.Group>
        <Menubar.Separator />
        <Menubar.Group>
          <Menubar.GroupLabel>Manage</Menubar.GroupLabel>
          <Menubar.Item>
            <Copy />
            Duplicate
          </Menubar.Item>
          <Menubar.Item>
            <Trash />
            Delete
          </Menubar.Item>
        </Menubar.Group>
      </Menubar.Menu>
    </Menubar>
  )
}
