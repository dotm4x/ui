import { Rating, Stack } from '@dotm4x/ui'

export default function Sizes() {
  return (
    <Stack gap={3}>
      <Rating label="Small" defaultValue={3} size="small" />
      <Rating label="Medium" defaultValue={3} size="medium" />
      <Rating label="Large" defaultValue={3} size="large" />
    </Stack>
  )
}
