import { Button, HighlightEffect } from '@dotm4x/ui'

export default function Default() {
  return (
    <HighlightEffect>
      {['Overview', 'Activity', 'Members', 'Settings'].map((label) => (
        <Button key={label} variant="ghost">
          {label}
        </Button>
      ))}
    </HighlightEffect>
  )
}
