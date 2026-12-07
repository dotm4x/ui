import { ColorPicker } from '@rayscale/frontier'

export default function Swatches() {
  return (
    <div style={{ width: '16rem' }}>
      <ColorPicker
        alpha
        label="Highlight"
        swatches={['#f43f5e', '#f59e0b', '#10b981', '#3b82f6']}
      />
    </div>
  )
}
