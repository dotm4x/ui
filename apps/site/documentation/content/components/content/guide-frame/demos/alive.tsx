import { GuideFrame } from '@dotm4x/ui'

export default function Alive() {
  return (
    <GuideFrame animate="beam" interactive style={{ width: '18rem', textAlign: 'center' }}>
      <strong>Move the pointer to a corner</strong>
    </GuideFrame>
  )
}
