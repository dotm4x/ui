import { Combobox, Search } from '@rayscale/frontier'

const fruit = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
]

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <Combobox required items={fruit} name="fruit">
        <Combobox.Input
          description="Used in your order."
          label="Fruit"
          leadingIcon={<Search aria-hidden="true" />}
        />
        <Combobox.Content align="start" side="top">
          <Combobox.List />
          <Combobox.Empty>No fruit found.</Combobox.Empty>
        </Combobox.Content>
      </Combobox>
      <Combobox items={fruit}>
        <Combobox.Input error="Choose a fruit." label="Required fruit" />
        <Combobox.Content>
          <Combobox.List />
        </Combobox.Content>
      </Combobox>
      <Combobox readOnly defaultValue="cherry" items={fruit}>
        <Combobox.Input label="Read only" />
      </Combobox>
    </div>
  )
}
