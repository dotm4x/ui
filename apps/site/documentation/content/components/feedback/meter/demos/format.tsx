import { Meter } from '@rayscale/frontier'

export default function Format() {
  return (
    <Meter
      showValue
      format={{ style: 'unit', unit: 'gigabyte' }}
      label="Storage used"
      max={128}
      value={48}
    />
  )
}
