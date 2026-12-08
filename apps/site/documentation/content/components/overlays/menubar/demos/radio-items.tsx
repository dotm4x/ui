import { Menubar } from '@rayscale/frontier'
import { useState } from 'react'

export default function RadioItems() {
  const [profile, setProfile] = useState('ada')

  return (
    <Menubar aria-label="Account">
      <Menubar.Menu label="Profiles">
        <Menubar.RadioGroup value={profile} onValueChange={setProfile}>
          <Menubar.RadioItem value="ada">Ada Lovelace</Menubar.RadioItem>
          <Menubar.RadioItem value="grace">Grace Hopper</Menubar.RadioItem>
          <Menubar.RadioItem value="alan">Alan Turing</Menubar.RadioItem>
        </Menubar.RadioGroup>
        <Menubar.Separator />
        <Menubar.Item>Add a profile</Menubar.Item>
      </Menubar.Menu>
    </Menubar>
  )
}
