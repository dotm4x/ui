import { Avatar, SpringEffect } from '@rayscale/frontier'

export default function Default() {
  return (
    <SpringEffect>
      <Avatar size="large">
        <Avatar.Character animated seed="Ada" />
      </Avatar>
    </SpringEffect>
  )
}
