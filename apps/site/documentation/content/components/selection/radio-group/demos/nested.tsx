import { RadioGroup } from '@dotm4x/ui'

export default function Nested() {
  return (
    <RadioGroup label="Payment" defaultValue="card">
      <RadioGroup.Item value="card" label="Card">
        <RadioGroup aria-label="Card brand" defaultValue="visa">
          <RadioGroup.Item value="visa" label="Visa" />
          <RadioGroup.Item value="amex" label="Amex" />
        </RadioGroup>
      </RadioGroup.Item>
      <RadioGroup.Item value="bank" label="Bank transfer" />
    </RadioGroup>
  )
}
