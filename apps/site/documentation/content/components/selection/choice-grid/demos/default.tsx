import { ChoiceGrid, Stack } from '@dotm4x/ui'

const layouts = [
  { value: 'list', label: 'List', columns: '1fr' },
  { value: 'split', label: 'Split', columns: '1fr 1fr' },
  { value: 'board', label: 'Board', columns: '1fr 1fr 1fr' },
]

export default function Default() {
  return (
    <ChoiceGrid
      aria-label="Layout"
      defaultValue="split"
      minItemWidth="5rem"
      style={{ width: '100%' }}
    >
      {layouts.map((layout) => (
        <ChoiceGrid.Item key={layout.value} value={layout.value}>
          <ChoiceGrid.Media>
            <Stack
              style={{ gridTemplateColumns: layout.columns, height: 48 }}
              gap={1}
              render={<span aria-hidden="true" />}
            >
              {layout.columns.split(' ').map((_, index) => (
                <span
                  key={index}
                  style={{
                    borderRadius: 'var(--m4x-radius-xs)',
                    background: 'var(--m4x-color-surface-active)',
                  }}
                />
              ))}
            </Stack>
          </ChoiceGrid.Media>
          <ChoiceGrid.Title>{layout.label}</ChoiceGrid.Title>
        </ChoiceGrid.Item>
      ))}
    </ChoiceGrid>
  )
}
