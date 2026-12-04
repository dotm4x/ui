import { ChoiceGrid } from '@rayscale/frontier'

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
            <span
              aria-hidden="true"
              style={{
                display: 'grid',
                gridTemplateColumns: layout.columns,
                gap: 4,
                height: 48,
              }}
            >
              {layout.columns.split(' ').map((_, index) => (
                <span
                  key={index}
                  style={{
                    borderRadius: 'var(--frontier-radius-xs)',
                    background: 'var(--frontier-color-surface-active)',
                  }}
                />
              ))}
            </span>
          </ChoiceGrid.Media>
          <ChoiceGrid.Title>{layout.label}</ChoiceGrid.Title>
        </ChoiceGrid.Item>
      ))}
    </ChoiceGrid>
  )
}
