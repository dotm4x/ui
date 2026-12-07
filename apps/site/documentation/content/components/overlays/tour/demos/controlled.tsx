import { Button, Tour } from '@rayscale/frontier'
import { useState } from 'react'

const steps = (
  <>
    <Tour.Step target="#demo-tour-save" title="Guardar">
      Guarda tu trabajo aquí.
    </Tour.Step>
    <Tour.Step target="#demo-tour-send" title="Enviar">
      Compártelo cuando esté listo.
    </Tour.Step>
  </>
)

export default function Demo() {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [finished, setFinished] = useState(false)

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--frontier-spacing-3)' }}>
      <Button id="demo-tour-save" variant="outline">
        Save
      </Button>
      <Button id="demo-tour-send" variant="outline">
        Send
      </Button>
      <Button
        onClick={() => {
          setStep(0)
          setOpen(true)
        }}
      >
        {finished ? 'Repetir' : 'Empezar'}
      </Button>
      <Tour
        labels={{ back: 'Atrás', next: 'Siguiente', finish: 'Listo', skip: 'Saltar' }}
        open={open}
        spotlightPadding={12}
        step={step}
        onFinish={() => {
          setFinished(true)
        }}
        onOpenChange={setOpen}
        onStepChange={setStep}
      >
        {steps}
      </Tour>
    </div>
  )
}
