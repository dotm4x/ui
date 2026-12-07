import { ImageZoom } from '@rayscale/frontier'
import { useState } from 'react'

const picture =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="500"%3E%3Crect width="800" height="500" fill="%230f766e"/%3E%3C/svg%3E'

export default function Demo() {
  const [open, setOpen] = useState(false)

  return (
    <ImageZoom maxZoom={3} open={open} onOpenChange={setOpen}>
      <ImageZoom.Trigger>
        <img alt="A green field" src={picture} style={{ width: '12rem' }} />
      </ImageZoom.Trigger>
      <ImageZoom.Content />
    </ImageZoom>
  )
}
