import { Card, LensEffect } from '@rayscale/frontier'

export default function Default() {
  return (
    <LensEffect>
      <Card style={{ padding: '2rem 3rem', maxWidth: '20rem' }}>
        <small>
          The small print: nothing here renews on its own, and you can leave whenever you like,
          taking your data with you.
        </small>
      </Card>
    </LensEffect>
  )
}
