import { Progress } from '@dotm4x/ui'

export default function Indeterminate() {
  return (
    <div style={{ display: 'grid', gap: 'var(--m4x-spacing-4)', width: '100%' }}>
      <Progress aria-label="Loading" />
      <Progress shape="circular" aria-label="Loading" />
    </div>
  )
}
