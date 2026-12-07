import { Checkbox, SegmentedControl, Switch, Toolbar } from '@rayscale/frontier'

export default function Selection() {
  return (
    <Toolbar aria-label="View">
      <Toolbar.Input render={<Checkbox label="Grid" />} />
      <Toolbar.Input render={<Switch label="Preview" />} />
      <Toolbar.Separator />
      <Toolbar.Widget>
        <SegmentedControl aria-label="Zoom" defaultValue="fit" size="small">
          <SegmentedControl.Item value="fit">Fit</SegmentedControl.Item>
          <SegmentedControl.Item value="full">Full</SegmentedControl.Item>
        </SegmentedControl>
      </Toolbar.Widget>
    </Toolbar>
  )
}
