import { Badge, MarqueeEffect } from '@dotm4x/ui'

export default function Default() {
  return (
    <MarqueeEffect style={{ width: '100%' }}>
      {['React', 'TypeScript', 'Accessible', 'Themeable', 'Animated', 'Tested'].map((label) => (
        <Badge key={label}>{label}</Badge>
      ))}
    </MarqueeEffect>
  )
}
