import { Resizable } from '@dotm4x/ui'

const frame = {
  width: '100%',
  height: '14rem',
  border: 'var(--m4x-border-width) solid var(--m4x-color-border)',
  borderRadius: 'var(--m4x-radius-lg)',
  overflow: 'hidden',
}

const content = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '100%',
  fontWeight: 'var(--m4x-font-weight-semibold)',
}

export default function Nested() {
  return (
    <div style={frame}>
      <Resizable>
        <Resizable.Panel defaultSize={30} minSize={15}>
          <div style={content}>Sidebar</div>
        </Resizable.Panel>
        <Resizable.Handle grip aria-label="Resize sidebar" />
        <Resizable.Panel defaultSize={70} minSize={30}>
          <Resizable orientation="vertical">
            <Resizable.Panel defaultSize={60} minSize={20}>
              <div style={content}>Editor</div>
            </Resizable.Panel>
            <Resizable.Handle grip aria-label="Resize editor" />
            <Resizable.Panel defaultSize={40} minSize={20}>
              <div style={content}>Terminal</div>
            </Resizable.Panel>
          </Resizable>
        </Resizable.Panel>
      </Resizable>
    </div>
  )
}
