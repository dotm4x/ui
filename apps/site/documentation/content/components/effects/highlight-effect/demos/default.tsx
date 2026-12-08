import { Button, HighlightEffect } from '@rayscale/frontier'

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
