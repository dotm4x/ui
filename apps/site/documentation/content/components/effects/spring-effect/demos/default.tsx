import { Avatar, SpringEffect } from '@dotm4x/ui'

export default function Default() {
  return (
    <SpringEffect>
      <Avatar size="large">
        <Avatar.Character animated seed="Ada" />
      </Avatar>
    </SpringEffect>
  )
}
