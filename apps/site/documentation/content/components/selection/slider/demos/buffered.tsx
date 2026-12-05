import { Slider } from '@rayscale/frontier'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <Slider buffered={70} defaultValue={25} label="Position" />
    </div>
  )
}
