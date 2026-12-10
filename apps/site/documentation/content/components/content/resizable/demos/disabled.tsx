import { Inline, Resizable } from '@dotm4x/ui'

const frame = {
  width: '100%',
  height: '14rem',
  border: 'var(--m4x-border-width) solid var(--m4x-color-border)',
  borderRadius: 'var(--m4x-radius-lg)',
  overflow: 'hidden',
}

export default function Disabled() {
  return (
    <div style={frame}>
      <Resizable disabled>
        <Resizable.Panel defaultSize={50}>
          <Inline
            style={{ height: '100%', fontWeight: 'var(--m4x-font-weight-semibold)' }}
            gap={0}
            justify="center"
          >
            One
          </Inline>
        </Resizable.Panel>
        <Resizable.Handle grip aria-label="Resize panels" />
        <Resizable.Panel defaultSize={50}>
          <Inline
            style={{ height: '100%', fontWeight: 'var(--m4x-font-weight-semibold)' }}
            gap={0}
            justify="center"
          >
            Two
          </Inline>
        </Resizable.Panel>
      </Resizable>
    </div>
  )
}
