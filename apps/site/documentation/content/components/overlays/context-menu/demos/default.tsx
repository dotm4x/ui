import { ContextMenu } from '@dotm4x/ui'

export default function Default() {
  return (
    <ContextMenu>
      <ContextMenu.Trigger style={{ padding: 'var(--m4x-spacing-8)', textAlign: 'center' }}>
        Right-click here
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Item>Copy</ContextMenu.Item>
        <ContextMenu.Item>Paste</ContextMenu.Item>
        <ContextMenu.Item>Delete</ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu>
  )
}
