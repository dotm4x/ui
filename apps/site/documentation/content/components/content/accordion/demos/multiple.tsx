import { Accordion } from '@dotm4x/ui'

export default function Multiple() {
  return (
    <div style={{ width: 360 }}>
      <Accordion type="multiple" defaultValue={['shipping', 'returns']}>
        <Accordion.Item value="shipping" title="Shipping">
          Orders ship within two business days.
        </Accordion.Item>
        <Accordion.Item value="returns" title="Returns">
          Items can be returned within thirty days.
        </Accordion.Item>
        <Accordion.Item value="support" title="Support">
          Messages are answered within a day.
        </Accordion.Item>
      </Accordion>
    </div>
  )
}
