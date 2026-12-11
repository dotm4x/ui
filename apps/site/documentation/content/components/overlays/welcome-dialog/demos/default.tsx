import { AppWindow, Button, Inline, Sparkles, Tour, WelcomeDialog } from '@dotm4x/ui'
import { useState } from 'react'

export default function Default() {
  const [tour, setTour] = useState(false)

  return (
    <Inline gap={3}>
      <WelcomeDialog>
        <WelcomeDialog.Trigger>Show the welcome</WelcomeDialog.Trigger>
        <WelcomeDialog.Content
          onStartTour={() => {
            setTour(true)
          }}
        >
          <WelcomeDialog.Step title="Welcome to Studio" media={<AppWindow />}>
            Record, trim, and share sound.
          </WelcomeDialog.Step>
          <WelcomeDialog.Step title="Made for you" media={<Sparkles />}>
            Pick a theme and arrange the panels your way.
          </WelcomeDialog.Step>
        </WelcomeDialog.Content>
      </WelcomeDialog>
      <Button id="demo-welcome-record" variant="outline">
        Record
      </Button>
      <Tour open={tour} onOpenChange={setTour}>
        <Tour.Step target="#demo-welcome-record" title="Start here">
          Press to record.
        </Tour.Step>
      </Tour>
    </Inline>
  )
}
