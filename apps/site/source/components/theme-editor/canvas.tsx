'use client'

import { memo, type ReactElement } from 'react'

import { Settings, SignIn } from './screens/account.tsx'
import { Cards } from './screens/cards.tsx'
import { Dashboard } from './screens/dashboard.tsx'
import { Pricing } from './screens/pricing.tsx'
import { Projects } from './screens/projects.tsx'
import { Colors, Typography } from './screens/reference.tsx'
import { Store } from './screens/store.tsx'
import type { View } from './view-list.ts'

import './screens/screens.css'

export type { View }

const views: { [view in View]: () => ReactElement } = {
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

function CanvasView({ view }: { view: View }): ReactElement {
  const Screen = views[view]

  return (
    <div className="screen-frame">
      <Screen />
    </div>
  )
}
