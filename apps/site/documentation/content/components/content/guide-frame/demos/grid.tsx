import { GuideFrame } from '@dotm4x/ui'

export default function Grid() {
  return (
    <GuideFrame columns={3} markers="cross" style={{ width: '100%', textAlign: 'center' }}>
      {['Fast', 'Accessible', 'Themeable', 'Typed', 'Animated', 'Tested'].map((label) => (
        <GuideFrame.Cell key={label}>{label}</GuideFrame.Cell>
      ))}
    </GuideFrame>
  )
}
