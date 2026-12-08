import { Menubar } from '@rayscale/frontier'
import { useState } from 'react'

export default function CheckboxItems() {
  const [ruler, setRuler] = useState(true)
  const [grid, setGrid] = useState(false)

  return (
    <Menubar aria-label="Canvas">
      <Menubar.Menu label="View">
        <Menubar.CheckboxItem checked={ruler} onCheckedChange={setRuler}>
          Show ruler
        </Menubar.CheckboxItem>
        <Menubar.CheckboxItem checked={grid} onCheckedChange={setGrid}>
          Show grid
        </Menubar.CheckboxItem>
      </Menubar.Menu>
    </Menubar>
  )
}
