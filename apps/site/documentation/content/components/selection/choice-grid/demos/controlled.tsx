import { ChoiceGrid } from '@rayscale/frontier'
import { useState } from 'react'

export default function Demo() {
  const [plan, setPlan] = useState('Team')

  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <ChoiceGrid aria-label="Plan" minItemWidth="6rem" value={plan} onValueChange={setPlan}>
        {['Free', 'Team', 'Business'].map((name) => (
          <ChoiceGrid.Item key={name} value={name}>
            {name}
          </ChoiceGrid.Item>
        ))}
      </ChoiceGrid>
      <output>Chosen: {plan}</output>
    </div>
  )
}
