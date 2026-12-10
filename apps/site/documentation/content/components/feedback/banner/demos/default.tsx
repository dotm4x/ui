import { Banner } from '@dotm4x/ui'

export default function Default() {
  return (
    <Banner actions={<a href="#upgrade">Upgrade</a>} dismissible variant="warning">
      The trial ends in 3 days.
    </Banner>
  )
}
