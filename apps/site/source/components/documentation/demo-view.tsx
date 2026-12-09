'use client'

import { Button, SquarePen, Tabs, Tooltip } from '@dotm4x/ui'
import { lazy, type ReactElement, Suspense, useMemo } from 'react'

import { packCode } from '#/components/playground/share.ts'
import { sitePath } from '#/site-path.ts'

import { HighlightedCode } from './highlighted-code.tsx'

/** The tabs of a demo: the live example and its source. The example loads in the browser. */
export function DemoView({
  directory,
  file,
  name,
  source,
}: {
  directory: string
  file: string
  name: string
  source: string
}): ReactElement {
  const Example = useMemo(
    () =>
      // The root page has no folder of its own, and the bundler needs a path for each case.
      lazy(() =>
        directory
          ? import(`../../../documentation/content/${directory}/demos/${file}`)
          : import(`../../../documentation/content/demos/${file}`),
      ),
    [directory, file],
  )

  return (
    <Tabs defaultValue="preview" className="documentation-demo">
      <Tabs.List aria-label={`${name} example`}>
        <Tabs.Trigger value="preview">Preview</Tabs.Trigger>
        <Tabs.Trigger value="code">Code</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="preview">
        <div className="documentation-demo__preview">
          <Tooltip content="Open in playground">
            <Button
              aria-label="Open in playground"
              className="documentation-demo__open"
              size="icon"
              variant="ghost"
              onClick={() => {
                const open = async () => {
                  const code = await packCode(source)
                  window.location.assign(sitePath(`/playground#code=${code}`))
                }

                open().catch(() => undefined)
              }}
            >
              <SquarePen />
            </Button>
          </Tooltip>
          <Suspense fallback={<p role="status">Loading example…</p>}>
            <Example />
          </Suspense>
        </div>
      </Tabs.Content>
      <Tabs.Content value="code">
        <HighlightedCode code={source} language="tsx" title={`${name}.tsx`} />
      </Tabs.Content>
    </Tabs>
  )
}
