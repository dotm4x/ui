import { Progress } from '@dotm4x/ui'

export default function Default() {
  return (
    <div style={{ width: '100%' }}>
      <Progress value={60} aria-label="Upload progress" />
    </div>
  )
}
