import { Inline, Resizable } from '@dotm4x/ui'

const frame = {
  width: '100%',
  height: '14rem',
  border: 'var(--m4x-border-width) solid var(--m4x-color-border)',
  borderRadius: 'var(--m4x-radius-lg)',
  overflow: 'hidden',
}

export default function Units() {
  return (
    <div style={frame}>
      <Resizable>
        <Resizable.Panel defaultSize="12rem" minSize="8rem" maxSize="20rem">
          <Inline
            style={{ height: '100%', fontWeight: 'var(--m4x-font-weight-semibold)' }}
            gap={0}
            justify="center"
          >
            Sidebar
          </Inline>
        </Resizable.Panel>
        <Resizable.Handle grip aria-label="Resize sidebar" />
        <Resizable.Panel>
          <Inline
            style={{ height: '100%', fontWeight: 'var(--m4x-font-weight-semibold)' }}
            gap={0}
            justify="center"
          >
            Content
          </Inline>
        </Resizable.Panel>
      </Resizable>
    </div>
  )
}
