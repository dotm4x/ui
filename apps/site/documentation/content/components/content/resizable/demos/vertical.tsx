import { Inline, Resizable } from '@dotm4x/ui'

const frame = {
  width: '100%',
  height: '14rem',
  border: 'var(--m4x-border-width) solid var(--m4x-color-border)',
  borderRadius: 'var(--m4x-radius-lg)',
  overflow: 'hidden',
}

export default function Vertical() {
  return (
    <div style={frame}>
      <Resizable orientation="vertical">
        <Resizable.Panel defaultSize={30} minSize={15}>
          <Inline
            style={{ height: '100%', fontWeight: 'var(--m4x-font-weight-semibold)' }}
            gap={0}
            justify="center"
          >
            Header
          </Inline>
        </Resizable.Panel>
        <Resizable.Handle grip aria-label="Resize header" />
        <Resizable.Panel defaultSize={70} minSize={15}>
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
