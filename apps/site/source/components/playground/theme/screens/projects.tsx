import {
  Avatar,
  Badge,
  Bell,
  Button,
  Grid,
  Inline,
  Plus,
  Progress,
  SearchField,
  Stack,
} from '@dotm4x/ui'
import type { ReactElement } from 'react'

import { Panel } from './parts.tsx'

const sections = ['Projects', 'Deployments', 'Logs', 'Analytics', 'Domains', 'Integrations']

const usage = [
  ['Requests', '5.6K of 1M', 12],
  ['Bandwidth', '20.7 MB of 10 GB', 6],
  ['Build minutes', '4,210 of 6,000', 70],
] as const

const projects = [
  ['atlas-web', 'atlas.example.com', 'fix: keep the menu open', 'Ready', 'AT'],
  ['ledger-api', 'api.ledger.example.com', 'feat: export invoices', 'Building', 'LA'],
  ['harbor-docs', 'docs.harbor.example.com', 'docs: add the guide', 'Ready', 'HD'],
  ['sprout-shop', 'No production deployment', 'chore: bump packages', 'Failed', 'SS'],
] as const

export function Projects(): ReactElement {
  return (
    <Inline className="screen screen-app" gap={0} wrap={false} align="stretch">
      <Stack
        className="screen-side"
        gap={1}
        justify="start"
        render={<nav aria-label="Example sections" />}
      >
        <strong>Acme team</strong>
        {sections.map((section, index) => (
          <span key={section} data-active={index === 0}>
            {section}
          </span>
        ))}
      </Stack>
      <Stack className="screen-main" justify="start">
        <Inline justify="between">
          <SearchField aria-label="Search projects" placeholder="Search projects" />
          <Button size="small">
            <Plus />
            New project
          </Button>
        </Inline>
        <Grid className="screen-split" gap={5}>
          <Stack className="screen-stack" gap={3} justify="start">
            <strong>Usage</strong>
            <Panel>
              <span className="screen-muted">Last 30 days</span>
              {usage.map(([label, amount, percent]) => (
                <Stack key={label} className="screen-stack" gap={3} justify="start">
                  <Inline justify="between">
                    <span>{label}</span>
                    <small className="screen-muted">{amount}</small>
                  </Inline>
                  <Progress aria-label={label} value={percent} />
                </Stack>
              ))}
            </Panel>
            <strong>Alerts</strong>
            <Panel className="screen-empty">
              <Bell />
              <span className="screen-muted">Alerts when errors spike across projects.</span>
              <Button size="small" variant="outline">
                Turn on alerts
              </Button>
            </Panel>
          </Stack>
          <Stack className="screen-stack" gap={3} justify="start">
            <strong>Projects</strong>
            {projects.map(([name, domain, commit, state, initials]) => (
              <Panel key={name}>
                <Inline justify="between">
                  <Inline wrap={false}>
                    <Avatar>
                      <Avatar.Fallback>{initials}</Avatar.Fallback>
                    </Avatar>
                    <div>
                      <strong>{name}</strong>
                      <div className="screen-muted">{domain}</div>
                    </div>
                  </Inline>
                  <Badge variant={state === 'Failed' ? 'danger' : 'secondary'}>{state}</Badge>
                </Inline>
                <small className="screen-muted">{commit}</small>
              </Panel>
            ))}
          </Stack>
        </Grid>
      </Stack>
    </Inline>
  )
}
