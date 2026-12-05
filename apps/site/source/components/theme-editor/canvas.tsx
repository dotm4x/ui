'use client'

import { memo, type ReactElement } from 'react'

import { Settings, SignIn } from './screens/account.tsx'
import { Cards } from './screens/cards.tsx'
import { Dashboard } from './screens/dashboard.tsx'
import { Pricing } from './screens/pricing.tsx'
import { Projects } from './screens/projects.tsx'
import { Colors, Typography } from './screens/reference.tsx'
import { Store } from './screens/store.tsx'
import type { TView } from './view-list.ts'

import './screens/screens.css'

export type { TView }

const views: { [view in TView]: () => ReactElement } = {
  cards: Cards,
  dashboard: Dashboard,
  pricing: Pricing,
  projects: Projects,
  store: Store,
  auth: SignIn,
  settings: Settings,
  typography: Typography,
  colors: Colors,
}

export const Canvas = memo(CanvasView)

function CanvasView({ view }: { view: TView }): ReactElement {
  const View = views[view]

  return (
    <div className="screen-frame">
      <View />
    </div>
  )
}
