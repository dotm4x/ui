import { Slider } from '@dotm4x/ui'

export default function Range() {
  return (
    <Slider
      label="Price"
      defaultValue={[20, 80]}
      thumbLabels={['Minimum price', 'Maximum price']}
      showValue
    />
  )
}
