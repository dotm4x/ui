import { Rating } from '@rayscale/frontier'

export default function Sizes() {
  return (
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      <Rating label="Small" defaultValue={3} size="small" />
      <Rating label="Medium" defaultValue={3} size="medium" />
      <Rating label="Large" defaultValue={3} size="large" />
    </div>
  )
}
