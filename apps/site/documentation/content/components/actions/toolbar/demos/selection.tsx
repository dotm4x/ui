import { Checkbox, SegmentedControl, Switch, Toolbar } from '@rayscale/frontier'

export default function Selection() {
  return (
    <Toolbar aria-label="View">
      <Toolbar.Input render={<Checkbox label="Grid" />} />
      <Toolbar.Input render={<Switch label="Preview" />} />
      <Toolbar.Separator />
      <Toolbar.Widget>
        <SegmentedControl
          aria-label="Zoom"
          defaultValue="fit"
          options={[
            { label: 'Fit', value: 'fit' },
            { label: 'Full', value: 'full' },
          ]}
          size="small"
        />
      </Toolbar.Widget>
    </Toolbar>
  )
}
