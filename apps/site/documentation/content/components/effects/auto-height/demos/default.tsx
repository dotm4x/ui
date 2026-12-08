import { AutoHeight, Button, Card } from '@rayscale/frontier'
import { useState } from 'react'

export default function Default() {
  const [more, setMore] = useState(false)

  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: '1rem' }}>
      <Card style={{ width: '18rem', padding: '1rem' }}>
        <AutoHeight>
          <p style={{ margin: 0 }}>Your order is on its way.</p>
          {more && (
            <p style={{ margin: '0.75rem 0 0' }}>
              It left the warehouse this morning and arrives on Thursday, between nine and noon.
            </p>
          )}
        </AutoHeight>
      </Card>
      <Button
        size="small"
        variant="outline"
        onClick={() => {
          setMore(!more)
        }}
      >
        {more ? 'Show less' : 'Show more'}
      </Button>
    </div>
  )
}
