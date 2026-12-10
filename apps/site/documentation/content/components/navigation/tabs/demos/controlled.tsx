import { Paragraph, Tabs } from '@dotm4x/ui'
import { useState } from 'react'

export default function Controlled() {
  const [value, setValue] = useState<string | null>('inbox')

  return (
    <>
      <Paragraph>Selected tab: {value}</Paragraph>
      <Tabs value={value} onValueChange={setValue}>
        <Tabs.List>
          <Tabs.Trigger value="inbox">Inbox</Tabs.Trigger>
          <Tabs.Trigger value="sent">Sent</Tabs.Trigger>
          <Tabs.Trigger value="drafts">Drafts</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="inbox">Messages waiting.</Tabs.Content>
        <Tabs.Content value="sent">Sent messages.</Tabs.Content>
        <Tabs.Content value="drafts">Unsent messages.</Tabs.Content>
      </Tabs>
    </>
  )
}
