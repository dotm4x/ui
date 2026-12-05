import { Button, Select } from '@rayscale/frontier'
import { useState } from 'react'

const fruit = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
]

function Options() {
  return (
    <Select.Content align="start" side="top">
      <Select.List>
        {fruit.map((item) => (
          <Select.Item key={item.value} value={item.value}>
            {item.label}
          </Select.Item>
        ))}
      </Select.List>
    </Select.Content>
  )
}

export default function Demo() {
  const [open, setOpen] = useState(false)

  return (
    <div style={{ display: 'grid', gap: 'var(--frontier-spacing-4)', width: 'min(100%, 22rem)' }}>
      <Select required name="fruit" open={open} onOpenChange={setOpen}>
        <Select.Label>Fruit</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Pick a fruit" />
          <Select.Icon />
        </Select.Trigger>
        <Options />
      </Select>
      <Button
        variant="outline"
        onClick={() => {
          setOpen(true)
        }}
      >
        Open the list
      </Button>
      <Select readOnly defaultValue="banana">
        <Select.Label>Read only</Select.Label>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
      </Select>
    </div>
  )
}
