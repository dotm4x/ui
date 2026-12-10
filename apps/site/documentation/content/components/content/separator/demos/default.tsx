import { Paragraph, Separator } from '@dotm4x/ui'

export default function Default() {
  return (
    <div style={{ width: 280 }}>
      <Paragraph>Account</Paragraph>
      <Separator style={{ margin: '12px 0' }} />
      <Paragraph>Billing</Paragraph>
    </div>
  )
}
