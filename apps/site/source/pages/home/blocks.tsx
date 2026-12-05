'use client'

import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Calendar,
  Card,
  Chart,
  Checkbox,
  Input,
  InputOTP,
  PasswordInput,
  Progress,
  RadioGroup,
  SegmentedControl,
  Slider,
  Stat,
  Switch,
  TagsInput,
} from '@rayscale/frontier'
import type { ReactElement, ReactNode } from 'react'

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

const periods = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
]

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
      <Block title="Storage and sound" description="Preferences of this device.">
        <Slider label="Volume" defaultValue={40} showValue />
        <Progress value={72} aria-label="Storage used" />
        <span>72 GB of 100 GB used</span>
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
      <Block title="Activity" description="How the team is doing.">
        <SegmentedControl label="Period" defaultValue="week">
          {periods.map(({ label, ...option }) => (
            <SegmentedControl.Item key={option.value} {...option}>
              {label}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl>
        <AvatarGroup>
          {['AM', 'JL', 'KR'].map((initials) => (
            <Avatar key={initials}>
              <Avatar.Fallback>{initials}</Avatar.Fallback>
            </Avatar>
          ))}
        </AvatarGroup>
        <Badge variant="success">24 tasks done</Badge>
      </Block>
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
      <Block title="Publish the post" description="Add topics so people find it.">
        <Input label="Title" defaultValue="Release notes" />
        <TagsInput defaultValue={['design', 'release']} label="Topics" placeholder="Add a topic" />
        <Badge variant="warning">Draft</Badge>
        <Button>Publish</Button>
      </Block>
    </>
  ),
]
