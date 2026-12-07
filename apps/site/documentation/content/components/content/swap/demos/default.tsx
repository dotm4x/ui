import { Button, Swap } from '@rayscale/frontier'
import { useState } from 'react'

const steps = ['Choose a plan.', 'Add a card. It is charged when the trial ends.', 'All set.']

export default function Default() {
  const [step, setStep] = useState(0)

  return (
    <div>
      <Swap value={step} direction="forward">
        <p>{steps[step]}</p>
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
