import { Banner } from '@rayscale/frontier'

export default function Default() {
  return (
    <Banner actions={<a href="#upgrade">Upgrade</a>} dismissible tone="warning">
      Your trial ends in 3 days.
    </Banner>
  )
}
