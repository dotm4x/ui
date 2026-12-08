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

export default function Vertical() {
  return (
    <div style={frame}>
      <Resizable orientation="vertical">
        <Resizable.Panel defaultSize={30} minSize={15}>
          <div style={content}>Header</div>
        </Resizable.Panel>
        <Resizable.Handle grip aria-label="Resize header" />
        <Resizable.Panel defaultSize={70} minSize={15}>
          <div style={content}>Content</div>
        </Resizable.Panel>
      </Resizable>
    </div>
  )
}
