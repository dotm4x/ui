import { QRCode } from '@dotm4x/ui'

export default function Demo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--m4x-spacing-4)' }}>
      <QRCode eyeVariant="circle" value="https://ui.dotm4x.com" variant="tiles" />
      <QRCode
        background="#ffffff"
        color="#1e3a8a"
        eyeColor="#be123c"
        eyeVariant="square"
        value="https://ui.dotm4x.com"
        variant="square"
      />
    </div>
  )
}
