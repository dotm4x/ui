import { ChoicePicker } from '@rayscale/frontier'

export default function Groups() {
  return (
    <ChoicePicker defaultValue={['small']} label="Options" type="multiple">
      <ChoicePicker.Group label="Size">
        <ChoicePicker.Option value="small">Small</ChoicePicker.Option>
        <ChoicePicker.Option value="large">Large</ChoicePicker.Option>
      </ChoicePicker.Group>
      <ChoicePicker.Group label="Finish">
        <ChoicePicker.Option value="matte">Matte</ChoicePicker.Option>
        <ChoicePicker.Option value="gloss">Gloss</ChoicePicker.Option>
      </ChoicePicker.Group>
    </ChoicePicker>
  )
}
