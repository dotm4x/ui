import { Card, ClickEffect } from '@dotm4x/ui'

export default function Default() {
  return (
    <ClickEffect>
      <Card style={{ padding: '2rem 3rem' }}>
        <strong>Click anywhere here</strong>
      </Card>
    </ClickEffect>
  )
}
