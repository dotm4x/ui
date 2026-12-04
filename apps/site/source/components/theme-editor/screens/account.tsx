'use client'

import { Avatar, Button, Input, Select, Switch } from '@rayscale/frontier'
import type { ReactElement } from 'react'

import { Panel } from './parts.js'

export function SignIn(): ReactElement {
  return (
    <div className="screen screen-signin">
      <aside>
        <strong>Northwind</strong>
        <blockquote>
          We moved the whole team in a week, and nobody has asked to go back.
          <footer>Priya Nair, head of design</footer>
        </blockquote>
      </aside>
      <div className="screen-stack">
        <h2>Welcome back</h2>
        <span className="screen-muted">Sign in to your account to continue.</span>
        <Button variant="outline">Continue with GitHub</Button>
        <Button variant="outline">Continue with Google</Button>
        <div className="screen-or">or</div>
        <Input label="Email" placeholder="you@example.com" type="email" />
        <Input label="Password" type="password" />
        <Button>Sign in</Button>
        <Button variant="ghost">Create an account</Button>
      </div>
    </div>
  )
}

const sections = ['Profile', 'Account', 'Appearance', 'Notifications', 'Billing']

export function Settings(): ReactElement {
  return (
    <div className="screen screen-app">
      <nav aria-label="Example sections" className="screen-side">
        <strong>Settings</strong>
        {sections.map((section, index) => (
          <span key={section} data-active={index === 0}>
            {section}
          </span>
        ))}
      </nav>
      <div className="screen-main">
        <Panel>
          <strong>Profile</strong>
          <span className="screen-muted">How others see you.</span>
          <div className="screen-row">
            <Avatar>
              <Avatar.Fallback>AP</Avatar.Fallback>
            </Avatar>
            <Button size="small" variant="outline">
              Change photo
            </Button>
          </div>
          <Input label="Display name" defaultValue="Ada Park" />
          <Input
            description="You can change it once every 30 days."
            label="Username"
            defaultValue="adapark"
          />
          <Select.Root defaultValue="en">
            <Select.Trigger aria-label="Language">
              <Select.Value>{() => 'English'}</Select.Value>
              <Select.Icon />
            </Select.Trigger>
            <Select.Content>
              <Select.List>
                <Select.Item value="en">English</Select.Item>
              </Select.List>
            </Select.Content>
          </Select.Root>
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
          <span className="screen-muted">This removes your data and cannot be undone.</span>
          <Button variant="danger">Delete account</Button>
        </Panel>
      </div>
    </div>
  )
}
