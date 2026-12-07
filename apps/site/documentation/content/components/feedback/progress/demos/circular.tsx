import { Progress } from '@rayscale/frontier'

export default function Circular() {
  return (
    <>
      <Progress shape="circular" size="small" value={30} aria-label="Small" />
      <Progress shape="circular" size="medium" value={60} aria-label="Medium" />
      <Progress shape="circular" size="large" value={90} aria-label="Large" />
    </>
  )
}
