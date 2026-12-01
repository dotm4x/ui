import { Sortable } from '@rayscale/frontier'
import { useState } from 'react'

export default function Default() {
  const [tasks, setTasks] = useState(['Write the brief', 'Draw the screens', 'Build the page'])

  return (
    <div style={{ width: '100%' }}>
      <Sortable<string> aria-label="Tasks" value={tasks} onValueChange={setTasks}>
        {tasks.map((task) => (
          <Sortable.Item key={task} label={task} value={task} />
        ))}
      </Sortable>
    </div>
  )
}
