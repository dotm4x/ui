import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { Button } from '../../actions/button/button.js'

import { Swap } from './swap.js'

const meta = { title: 'Components/Swap', component: Swap } satisfies Meta<typeof Swap>

export default meta

const steps = ['Choose a plan.', 'Add a card. It is charged when the trial ends.', 'All set.']

function Steps() {
  const [step, setStep] = useState(0)

  return (
    <>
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
    </>
  )
}

export const Default: StoryObj = { render: () => <Steps /> }
