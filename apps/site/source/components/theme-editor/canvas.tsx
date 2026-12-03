'use client'

import { Badge, Button, Callout, Card, Check, Info, Input, Switch } from '@rayscale/frontier'
import { type ComponentType, lazy, type ReactElement, Suspense } from 'react'

export type TView = 'components' | 'dashboard' | 'form'

// The demos of the documentation: real components, already tested.
const demo = (load: () => Promise<{ default: ComponentType }>) => lazy(load)

const Calendar = demo(
  () => import('../../../documentation/content/components/selection/calendar/demos/default.js'),
)
const Statistic = demo(
  () => import('../../../documentation/content/components/content/stat/demos/default.js'),
)
const Table = demo(
  () => import('../../../documentation/content/components/content/data-table/demos/default.js'),
)
const Progress = demo(
  () => import('../../../documentation/content/components/feedback/progress/demos/default.js'),
)
const Meter = demo(
  () => import('../../../documentation/content/components/feedback/meter/demos/default.js'),
)
const People = demo(
  () => import('../../../documentation/content/components/content/avatar-group/demos/default.js'),
)
const Rating = demo(
  () => import('../../../documentation/content/components/selection/rating/demos/default.js'),
)
const Tags = demo(
  () => import('../../../documentation/content/components/fields/tags-input/demos/default.js'),
)
const Radios = demo(
  () => import('../../../documentation/content/components/selection/radio-group/demos/default.js'),
)
const Code = demo(
  () => import('../../../documentation/content/components/fields/input-otp/demos/default.js'),
)
const Password = demo(
  () => import('../../../documentation/content/components/fields/password-input/demos/default.js'),
)
const Quantity = demo(
  () => import('../../../documentation/content/components/fields/number-field/demos/default.js'),
)
const Volume = demo(
  () => import('../../../documentation/content/components/selection/slider/demos/default.js'),
)

function Account(): ReactElement {
  return (
    <Card className="theme-editor__card">
      <strong>Create your account</strong>
      <Input label="Email" placeholder="you@example.com" />
      <Input label="Name" error="Tell us what to call you." />
      <Switch label="Send me news" defaultChecked />
      <div className="theme-editor__buttons">
        <Button>
          <Check />
          Create
        </Button>
        <Button variant="secondary">Later</Button>
        <Button variant="outline">Help</Button>
        <Button variant="ghost">Skip</Button>
        <Button variant="danger">Delete</Button>
      </div>
    </Card>
  )
}

function Piece({ children }: { children: React.ReactNode }): ReactElement {
  return <Card className="theme-editor__card">{children}</Card>
}

const views: { [view in TView]: () => ReactElement } = {
  components: () => (
    <div className="theme-editor__masonry">
      <Account />
      <Piece>
        <Calendar />
      </Piece>
      <Piece>
        <div className="theme-editor__buttons">
          <Badge>New</Badge>
          <Badge variant="secondary">Draft</Badge>
          <Badge variant="outline">Archived</Badge>
        </div>
        <Rating />
        <Volume />
        <Progress />
        <Callout>
          <Callout.Icon>
            <Info />
          </Callout.Icon>
          <Callout.Content>Your changes are saved as you type.</Callout.Content>
        </Callout>
      </Piece>
      <Piece>
        <Tags />
        <Radios />
      </Piece>
    </div>
  ),
  dashboard: () => (
    <div className="theme-editor__board">
      <Piece>
        <Statistic />
      </Piece>
      <Piece>
        <Meter />
        <Progress />
      </Piece>
      <Piece>
        <strong>Team</strong>
        <People />
        <Button variant="outline">Invite</Button>
      </Piece>
      <Card className="theme-editor__card theme-editor__wide">
        <Table />
      </Card>
    </div>
  ),
  form: () => (
    <div className="theme-editor__form">
      <Piece>
        <strong>Delivery</strong>
        <Input label="Address" placeholder="Street and number" />
        <Quantity />
        <Radios />
        <Password />
        <Code />
        <Switch label="Leave it at the door" />
        <div className="theme-editor__buttons">
          <Button>Place order</Button>
          <Button variant="ghost">Cancel</Button>
        </div>
      </Piece>
    </div>
  ),
}

export function Canvas({ view }: { view: TView }): ReactElement {
  const View = views[view]

  return (
    <Suspense fallback={<p role="status">Loading…</p>}>
      <View />
    </Suspense>
  )
}
