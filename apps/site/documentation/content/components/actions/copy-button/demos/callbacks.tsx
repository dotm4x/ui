import { CopyButton, Paragraph } from '@dotm4x/ui'
import { useState } from 'react'

export default function Callbacks() {
  const [message, setMessage] = useState('Nothing copied yet.')

  return (
    <>
      <CopyButton
        value="pnpm add @dotm4x/ui"
        onCopy={(value) => {
          setMessage(`Copied ${value}`)
        }}
        onError={() => {
          setMessage('The text could not be copied.')
        }}
      />
      <Paragraph>{message}</Paragraph>
    </>
  )
}
