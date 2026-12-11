import { Button, Inline, Text, WelcomeDialog } from '@dotm4x/ui'
import { useState } from 'react'

export default function Controlled() {
  const [open, setOpen] = useState(false)
  const [finished, setFinished] = useState(false)

  return (
    <Inline gap={3}>
      <Button
        variant="outline"
        onClick={() => {
          setFinished(false)
          setOpen(true)
        }}
      >
        Start the setup guide
      </Button>
      <Text tone="muted">{finished ? 'Guide finished' : 'Guide not finished'}</Text>
      <WelcomeDialog open={open} onOpenChange={setOpen}>
        <WelcomeDialog.Content
          onFinish={() => {
            setFinished(true)
          }}
        >
          <WelcomeDialog.Step title="Connect a source">Pick where files live.</WelcomeDialog.Step>
          <WelcomeDialog.Step title="Invite the team">Share the workspace.</WelcomeDialog.Step>
        </WelcomeDialog.Content>
      </WelcomeDialog>
    </Inline>
  )
}
