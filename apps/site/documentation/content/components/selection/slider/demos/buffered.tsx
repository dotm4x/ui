import { Slider } from '@dotm4x/ui'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-4)', width: 'min(100%, 22rem)' }}>
      <Slider buffered={70} defaultValue={25} label="Position" />
    </div>
  )
}
