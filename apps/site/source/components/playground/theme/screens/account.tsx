import { Avatar, Button, Grid, Heading, Inline, Input, Select, Stack, Switch } from '@dotm4x/ui'
import type { ReactElement } from 'react'

import { Panel } from './parts.tsx'

export function SignIn(): ReactElement {
  return (
    <Grid className="screen screen-signin" gap={0}>
      <Stack gap={0} justify="between" render={<aside />}>
        <strong>Northwind</strong>
        <blockquote>
          We moved the whole team in a week, and nobody has asked to go back.
          <footer>Priya Nair, head of design</footer>
        </blockquote>
      </Stack>
      <Stack className="screen-stack" gap={3} justify="start">
        <Heading>Welcome back</Heading>
        <span className="screen-muted">Sign in to continue.</span>
        <Button variant="outline">Continue with GitHub</Button>
        <Button variant="outline">Continue with Google</Button>
        <div className="screen-or">or</div>
        <Input label="Email" placeholder="you@example.com" type="email" />
        <Input label="Password" type="password" />
        <Button>Sign in</Button>
        <Button variant="ghost">Create an account</Button>
      </Stack>
    </Grid>
  )
}

const sections = ['Profile', 'Account', 'Appearance', 'Notifications', 'Billing']

export function Settings(): ReactElement {
  return (
    <Inline className="screen screen-app" gap={0} wrap={false} align="stretch">
      <Stack
        className="screen-side"
        gap={1}
        justify="start"
        render={<nav aria-label="Example sections" />}
      >
        <strong>Settings</strong>
        {sections.map((section, index) => (
          <span key={section} data-active={index === 0}>
            {section}
          </span>
        ))}
      </Stack>
      <Stack className="screen-main" justify="start">
        <Panel>
          <strong>Profile</strong>
          <span className="screen-muted">The public name and photo.</span>
          <Inline wrap={false}>
            <Avatar>
              <Avatar.Fallback>AP</Avatar.Fallback>
            </Avatar>
            <Button size="small" variant="outline">
              Change photo
            </Button>
          </Inline>
          <Input label="Display name" defaultValue="Ada Park" />
          <Input
            description="It can be changed once every 30 days."
            label="Username"
            defaultValue="adapark"
          />
          <Select defaultValue="en">
            <Select.Trigger aria-label="Language">
              <Select.Value>{() => 'English'}</Select.Value>
              <Select.Icon />
            </Select.Trigger>
            <Select.Content>
              <Select.List>
                <Select.Item value="en">English</Select.Item>
              </Select.List>
            </Select.Content>
          </Select>
        </Panel>
        <Panel>
          <strong>Notifications</strong>
          <Switch defaultChecked label="Mentions and replies" />
          <Switch defaultChecked label="Weekly summary" />
          <Switch label="Product news" />
          <Button>Save changes</Button>
        </Panel>
        <Panel className="screen-danger">
          <strong>Delete account</strong>
          <span className="screen-muted">This removes the data and cannot be undone.</span>
          <Button variant="danger">Delete account</Button>
        </Panel>
      </Stack>
    </Inline>
  )
}
