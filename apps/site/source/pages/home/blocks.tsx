'use client'

import {
  Avatar,
  Button,
  Calendar,
  Card,
  Chart,
  Checkbox,
  CopyButton,
  Input,
  InputOTP,
  Item,
  PasswordInput,
  Progress,
  RadioGroup,
  SegmentedControl,
  Select,
  Slider,
  Stat,
  Switch,
} from '@rayscale/frontier'
import { type ReactElement, type ReactNode, useState } from 'react'

function Block({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}): ReactElement {
  return (
    <Card className="wall__card">
      <Card.Header>
        <Card.Title>{title}</Card.Title>
        <Card.Description>{description}</Card.Description>
      </Card.Header>
      <Card.Content className="wall__content">{children}</Card.Content>
    </Card>
  )
}

const visits = [
  { day: 'Mon', visits: 120 },
  { day: 'Tue', visits: 180 },
  { day: 'Wed', visits: 150 },
  { day: 'Thu', visits: 240 },
  { day: 'Fri', visits: 210 },
]

const members = [
  { initials: 'AM', name: 'Ana Mora', role: 'Editor' },
  { initials: 'JL', name: 'Jon Lee', role: 'Viewer' },
]

function Plan(): ReactElement {
  const [billing, setBilling] = useState('monthly')

  return (
    <Block title="Choose a plan" description="Change it whenever you like.">
      <SegmentedControl
        aria-label="Billing"
        value={billing}
        onValueChange={(next) => {
          setBilling(next)
        }}
      >
        <SegmentedControl.Item value="monthly">Monthly</SegmentedControl.Item>
        <SegmentedControl.Item value="yearly">Yearly</SegmentedControl.Item>
      </SegmentedControl>
      <Stat>
        <Stat.Label>Team, per person each month</Stat.Label>
        <Stat.Value
          value={billing === 'yearly' ? 10 : 12}
          format={{ style: 'currency', currency: 'USD' }}
          locale="en-US"
        />
      </Stat>
      <Button>Upgrade</Button>
    </Block>
  )
}

/** Pieces of real products, a column of the wall each. */
export const columns: readonly (() => ReactElement)[] = [
  (): ReactElement => (
    <>
      <Block title="Invite a teammate" description="Bring someone into your workspace.">
        <Input label="Email address" type="email" placeholder="teammate@company.com" />
        <RadioGroup label="Access" defaultValue="member">
          <RadioGroup.Item value="member" label="Member" />
          <RadioGroup.Item value="viewer" label="Viewer" />
        </RadioGroup>
        <Button>Send invitation</Button>
      </Block>
      <Block title="Check your phone" description="Enter the code we just sent you.">
        <InputOTP label="Verification code" />
        <Button variant="outline">Send it again</Button>
      </Block>
    </>
  ),
  (): ReactElement => (
    <>
      <Block title="Revenue" description="Team plan, this month.">
        <Stat>
          <Stat.Label>Collected</Stat.Label>
          <Stat.Value
            value={12400}
            format={{ style: 'currency', currency: 'USD' }}
            locale="en-US"
          />
          <Stat.Change value={0.082} locale="en-US">
            vs last month
          </Stat.Change>
        </Stat>
        <Chart data={visits} xKey="day" config={{ visits: { label: 'Visits' } }}>
          <Chart.Plot aria-label="Visits by day of the week">
            <Chart.XAxis />
            <Chart.Bar dataKey="visits" />
            <Chart.Tooltip />
          </Chart.Plot>
        </Chart>
      </Block>
      <Block title="Notifications" description="Choose what reaches you.">
        <Switch label="Mentions" defaultChecked />
        <Switch label="Weekly summary" />
        <Switch label="Product news" />
      </Block>
    </>
  ),
  (): ReactElement => (
    <>
      <Block title="Schedule a review" description="Pick a day that works.">
        <Calendar defaultMonth={new Date(2025, 2, 1)} locale="en-US" />
        <Button>Book it</Button>
      </Block>
      <Block title="Sound" description="How this device sounds.">
        <Slider label="Volume" defaultValue={40} showValue />
        <Slider label="Effects" defaultValue={70} showValue />
        <Switch label="Mute during calls" defaultChecked />
      </Block>
    </>
  ),
  (): ReactElement => (
    <>
      <Block title="Sign in" description="Welcome back.">
        <Input label="Email" type="email" placeholder="you@example.com" />
        <PasswordInput label="Password" />
        <Checkbox label="Remember me" />
        <Button>Sign in</Button>
      </Block>
      <Plan />
    </>
  ),
  (): ReactElement => (
    <>
      <Block title="Getting started" description="A few steps to set up your workspace.">
        <Progress value={33} aria-label="Setup progress" />
        <Checkbox label="Complete your profile" defaultChecked />
        <Checkbox label="Invite your team" />
        <Checkbox label="Create a project" />
      </Block>
      <Block title="Share the project" description="Choose who can see it.">
        {members.map(({ initials, name, role }) => (
          <Item key={initials} style={{ paddingInline: 0 }}>
            <Item.Media>
              <Avatar>
                <Avatar.Fallback>{initials}</Avatar.Fallback>
              </Avatar>
            </Item.Media>
            <Item.Content>
              <Item.Title>{name}</Item.Title>
            </Item.Content>
            <Item.Actions>
              <Select defaultValue={role}>
                <Select.Trigger aria-label={`Role of ${name}`} style={{ inlineSize: '8.5rem' }}>
                  <Select.Value />
                  <Select.Icon />
                </Select.Trigger>
                <Select.Content>
                  <Select.List>
                    {['Editor', 'Viewer'].map((option) => (
                      <Select.Item key={option} value={option}>
                        {option}
                      </Select.Item>
                    ))}
                  </Select.List>
                </Select.Content>
              </Select>
            </Item.Actions>
          </Item>
        ))}
        <CopyButton label="Copy link" value="https://example.com/project" variant="primary" />
      </Block>
    </>
  ),
]
