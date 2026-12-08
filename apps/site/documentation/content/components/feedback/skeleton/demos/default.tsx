import { Skeleton } from '@dotm4x/ui'

export default function Default() {
  return (
    <div style={{ display: 'grid', gap: 8, width: 280 }}>
      <Skeleton variant="text" width="60%" />
      <Skeleton variant="text" />
      <Skeleton variant="text" width="80%" />
    </div>
  )
}
