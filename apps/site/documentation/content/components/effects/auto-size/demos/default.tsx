import { AutoSize, Button, Card, Paragraph, Stack } from '@dotm4x/ui'
import { useState } from 'react'

export default function Default() {
  const [more, setMore] = useState(false)

  return (
    <Stack align="center">
      <Card style={{ width: '18rem', padding: '1rem' }}>
        <AutoSize>
          <Paragraph>The order is on its way.</Paragraph>
          {more && (
            <Paragraph style={{ margin: '0.75rem 0 0' }}>
              It left the warehouse this morning and arrives on Thursday, between nine and noon.
            </Paragraph>
          )}
        </AutoSize>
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
    </Stack>
  )
}
