import { Button, Paragraph, Swap } from '@dotm4x/ui'
import { useState } from 'react'

const steps = ['Choose a plan.', 'Add a card. It is charged when the trial ends.', 'All set.']

export default function Default() {
  const [step, setStep] = useState(0)

  return (
    <div>
      <Swap value={step} direction="forward">
        <Paragraph>{steps[step]}</Paragraph>
      </Swap>
      <Button
        onClick={() => {
          setStep((step + 1) % steps.length)
        }}
      >
        Next
      </Button>
    </div>
  )
}
