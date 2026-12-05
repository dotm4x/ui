import { QRCode } from '@rayscale/frontier'

export default function Demo() {
  return (
    <QRCode
      errorCorrection="H"
      logo="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='11' fill='%232563eb'/%3E%3C/svg%3E"
      logoSize={0.25}
      margin={2}
      size="12rem"
      value="https://github.com/rayscale/frontier"
    />
  )
}
