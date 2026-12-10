import { Paragraph, TextRotate } from '@dotm4x/ui'

export default function Default() {
  return (
    <Paragraph style={{ fontSize: '1.5rem' }}>
      Made for <TextRotate words={['designers', 'developers', 'everyone']} />
    </Paragraph>
  )
}
