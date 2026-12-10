import { Empty, SearchX, Stack } from '@dotm4x/ui'

export default function Sizes() {
  return (
    <Stack>
      {(['small', 'medium', 'large'] as const).map((size) => (
        <Empty key={size} size={size} variant="outline">
          <Empty.Header>
            <Empty.Media variant="icon">
              <SearchX />
            </Empty.Media>
            <Empty.Title>No results</Empty.Title>
            <Empty.Description>The {size} size.</Empty.Description>
          </Empty.Header>
        </Empty>
      ))}
    </Stack>
  )
}
