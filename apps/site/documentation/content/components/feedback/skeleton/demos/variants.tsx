import { Inline, Skeleton } from '@dotm4x/ui'

export default function Variants() {
  return (
    <Inline gap={4}>
      <Skeleton variant="circular" width={48} />
      <Skeleton variant="rectangular" width={120} height={48} />
      <Skeleton variant="text" width={160} />
    </Inline>
  )
}
