import { Avatar } from '@dotm4x/ui'

export default function BrokenImage() {
  return (
    <Avatar>
      <Avatar.Image src="/missing-photo.jpg" alt="" />
      <Avatar.Fallback>AM</Avatar.Fallback>
    </Avatar>
  )
}
