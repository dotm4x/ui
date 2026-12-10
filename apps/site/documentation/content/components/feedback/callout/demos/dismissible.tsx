import { Button, Callout, CheckCircle, Paragraph } from '@dotm4x/ui'
import { useState } from 'react'

export default function Dismissible() {
  const [visible, setVisible] = useState(true)

  if (!visible) {
    return (
      <Button
        variant="outline"
        onClick={() => {
          setVisible(true)
        }}
      >
        Show the message again
      </Button>
    )
  }

  return (
    <Callout
      variant="success"
      role="status"
      onDismiss={() => {
        setVisible(false)
      }}
    >
      <Callout.Icon>
        <CheckCircle />
      </Callout.Icon>
      <Callout.Content>
        <Callout.Title>Changes saved</Callout.Title>
        <Paragraph>Settings are up to date.</Paragraph>
      </Callout.Content>
    </Callout>
  )
}
