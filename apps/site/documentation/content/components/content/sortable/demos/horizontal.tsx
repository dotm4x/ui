import { Badge, Sortable } from '@rayscale/frontier'
import { useState } from 'react'

export default function Horizontal() {
  const [columns, setColumns] = useState(['Name', 'Owner', 'Date'])

  return (
    <Sortable<string>
      aria-label="Columns"
      orientation="horizontal"
      value={columns}
      onValueChange={setColumns}
    >
      {columns.map((column) => (
        <Sortable.Item key={column} label={column} value={column}>
          <Badge>{column}</Badge>
        </Sortable.Item>
      ))}
    </Sortable>
  )
}
