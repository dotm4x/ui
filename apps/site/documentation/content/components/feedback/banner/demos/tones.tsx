import { Banner, Bell, Stack } from '@dotm4x/ui'

export default function Demo() {
  return (
    <Stack style={{ width: 'min(100%, 40rem)' }}>
      <Banner variant="info">A new version is available.</Banner>
      <Banner variant="success">The changes are live.</Banner>
      <Banner icon={<Bell aria-hidden="true" />} variant="danger">
        Payments are failing.
      </Banner>
    </Stack>
  )
}
