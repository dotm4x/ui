import { Card, TiltEffect } from '@dotm4x/ui'

export default function Default() {
  return (
    <TiltEffect>
      <Card style={{ padding: '3rem 4rem' }}>
        <strong>Tilt me</strong>
      </Card>
    </TiltEffect>
  )
}
