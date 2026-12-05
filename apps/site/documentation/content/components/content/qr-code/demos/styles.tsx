import { QRCode } from '@rayscale/frontier'

export default function Demo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--frontier-spacing-4)' }}>
      <QRCode eyeVariant="circle" value="https://rayscale.online" variant="tiles" />
      <QRCode
        background="#ffffff"
        color="#1e3a8a"
        eyeColor="#be123c"
        eyeVariant="square"
        value="https://rayscale.online"
        variant="square"
      />
    </div>
  )
}
