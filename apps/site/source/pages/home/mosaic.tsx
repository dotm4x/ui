'use client'

import { Card } from '@rayscale/frontier'
import { type ComponentType, lazy, type ReactElement, Suspense } from 'react'

import { sitePath } from '#/site-path.js'

interface TPiece {
  title: string
  href: string
  Example: ComponentType
}

// The demos of the documentation: the real components, working.
const pieces: readonly TPiece[] = [
  [
    'Switch',
    'switch',
    () => import('../../../documentation/content/components/selection/switch/demos/default.js'),
  ],
  [
    'Calendar',
    'calendar',
    () => import('../../../documentation/content/components/selection/calendar/demos/default.js'),
  ],
  [
    'Password input',
    'password-input',
    () =>
      import('../../../documentation/content/components/fields/password-input/demos/default.js'),
  ],
  [
    'Statistic',
    'stat',
    () => import('../../../documentation/content/components/content/stat/demos/default.js'),
  ],
  [
    'Segmented control',
    'segmented-control',
    () =>
      import('../../../documentation/content/components/selection/segmented-control/demos/default.js'),
  ],
  [
    'Slider',
    'slider',
    () => import('../../../documentation/content/components/selection/slider/demos/default.js'),
  ],
  [
    'One time code',
    'input-otp',
    () => import('../../../documentation/content/components/fields/input-otp/demos/default.js'),
  ],
  [
    'Toast',
    'toast',
    () => import('../../../documentation/content/components/feedback/toast/demos/default.js'),
  ],
  [
    'Tags input',
    'tags-input',
    () => import('../../../documentation/content/components/fields/tags-input/demos/default.js'),
  ],
  [
    'Rating',
    'rating',
    () => import('../../../documentation/content/components/selection/rating/demos/default.js'),
  ],
  [
    'Progress',
    'progress',
    () => import('../../../documentation/content/components/feedback/progress/demos/default.js'),
  ],
  [
    'Number field',
    'number-field',
    () => import('../../../documentation/content/components/fields/number-field/demos/default.js'),
  ],
  [
    'Stepper',
    'stepper',
    () => import('../../../documentation/content/components/navigation/stepper/demos/default.js'),
  ],
  [
    'Avatar group',
    'avatar-group',
    () => import('../../../documentation/content/components/content/avatar-group/demos/default.js'),
  ],
].map(([title, slug, load]) => ({
  title: title as string,
  href: sitePath(`/documentation/components/${slug as string}`),
  Example: lazy(load as () => Promise<{ default: ComponentType }>),
}))

export function Mosaic(): ReactElement {
  return (
    <ul className="mosaic">
      {pieces.map(({ title, href, Example }) => (
        <li key={href} className="mosaic__piece">
          <Card className="mosaic__card">
            <a className="mosaic__name" href={href}>
              {title}
            </a>
            <div className="mosaic__example">
              <Suspense fallback={<span role="status">Loading…</span>}>
                <Example />
              </Suspense>
            </div>
          </Card>
        </li>
      ))}
    </ul>
  )
}
