import {
  AlertDialog,
  Avatar,
  Button,
  Card,
  Input,
  Select,
  Switch,
  Tabs,
  toast,
  ToastProvider,
} from '@rayscale/frontier'
import { type SyntheticEvent, useState } from 'react'

const notifications = [
  { label: 'Comments on your work', on: true },
  { label: 'Mentions', on: true },
  { label: 'Weekly summary', on: false },
]

// The same frame as the sidebar examples. Full screen, it has no edges.
const frame = {
  inlineSize: '100%',
  blockSize: 'var(--block-height, 40rem)',
  border: 'var(--block-border, var(--frontier-border-width) solid var(--frontier-color-border))',
  borderRadius: 'var(--block-radius, var(--frontier-radius-lg))',
  overflow: 'auto',
}

const column = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--frontier-spacing-4)',
} as const

export default function Settings() {
  const [name, setName] = useState('Ada Lovelace')
  const initials = name
    .split(' ')
    .map((word) => word.charAt(0))
    .join('')
    .slice(0, 2)

  function save(event: SyntheticEvent) {
    event.preventDefault()
    toast('Your changes are saved.')
  }

  return (
    <div style={frame}>
      <div
        style={{
          ...column,
          maxInlineSize: '36rem',
          marginInline: 'auto',
          padding: 'var(--frontier-spacing-6)',
        }}
      >
        <h3 style={{ margin: 0 }}>Settings</h3>
        <Tabs defaultValue="profile">
          <Tabs.List aria-label="Settings">
            <Tabs.Trigger value="profile">Profile</Tabs.Trigger>
            <Tabs.Trigger value="notifications">Notifications</Tabs.Trigger>
            <Tabs.Trigger value="account">Account</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="profile">
            <Card>
              <Card.Header>
                <Card.Title>Profile</Card.Title>
                <Card.Description>How others see you.</Card.Description>
              </Card.Header>
              <Card.Content>
                <form onSubmit={save} style={column}>
                  <Avatar>
                    <Avatar.Fallback>{initials}</Avatar.Fallback>
                  </Avatar>
                  <Input
                    label="Name"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value)
                    }}
                  />
                  <Input
                    label="Email"
                    type="email"
                    autoComplete="email"
                    required
                    defaultValue="ada@example.com"
                  />
                  <Select defaultValue="English">
                    <Select.Label>Language</Select.Label>
                    <Select.Trigger>
                      <Select.Value />
                      <Select.Icon />
                    </Select.Trigger>
                    <Select.Content>
                      <Select.List>
                        <Select.Item value="English">English</Select.Item>
                        <Select.Item value="Español">Español</Select.Item>
                        <Select.Item value="Português">Português</Select.Item>
                      </Select.List>
                    </Select.Content>
                  </Select>
                  <Button type="submit">Save changes</Button>
                </form>
              </Card.Content>
            </Card>
          </Tabs.Content>
          <Tabs.Content value="notifications">
            <Card>
              <Card.Header>
                <Card.Title>Notifications</Card.Title>
                <Card.Description>What we send to your email.</Card.Description>
              </Card.Header>
              <Card.Content>
                <div style={column}>
                  {notifications.map(({ label, on }) => (
                    <Switch
                      key={label}
                      label={label}
                      defaultChecked={on}
                      onChange={(event) => {
                        toast(`${label}: ${event.target.checked ? 'on' : 'off'}.`)
                      }}
                    />
                  ))}
                </div>
              </Card.Content>
            </Card>
          </Tabs.Content>
          <Tabs.Content value="account">
            <Card>
              <Card.Header>
                <Card.Title>Delete account</Card.Title>
                <Card.Description>Your projects and files go with it.</Card.Description>
              </Card.Header>
              <Card.Content>
                <AlertDialog>
                  <AlertDialog.Trigger>
                    <Button variant="danger">Delete account</Button>
                  </AlertDialog.Trigger>
                  <AlertDialog.Content>
                    <AlertDialog.Header>
                      <AlertDialog.Title>Delete your account?</AlertDialog.Title>
                      <AlertDialog.Description>This cannot be undone.</AlertDialog.Description>
                    </AlertDialog.Header>
                    <AlertDialog.Footer>
                      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
                      <AlertDialog.Action
                        onClick={() => {
                          toast('This is an example: nothing was deleted.')
                        }}
                      >
                        Delete account
                      </AlertDialog.Action>
                    </AlertDialog.Footer>
                  </AlertDialog.Content>
                </AlertDialog>
              </Card.Content>
            </Card>
          </Tabs.Content>
        </Tabs>
      </div>
      <ToastProvider />
    </div>
  )
}
