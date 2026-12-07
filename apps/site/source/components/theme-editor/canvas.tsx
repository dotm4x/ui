'use client'

import { memo, type ReactElement } from 'react'

import { Settings, SignIn } from './screens/account.js'
import { Cards } from './screens/cards.js'
import { Dashboard } from './screens/dashboard.js'
import { Pricing } from './screens/pricing.js'
import { Projects } from './screens/projects.js'
import { Colors, Typography } from './screens/reference.js'
import { Store } from './screens/store.js'
import type { TView } from './view-list.js'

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
