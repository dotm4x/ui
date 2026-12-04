import { ChoiceGrid } from '@rayscale/frontier'

export default function Default() {
  return (
    <ChoiceGrid aria-label="Plan" defaultValue="team" style={{ width: '100%' }}>
      {['Hobby', 'Team', 'Company'].map((name) => (
        <ChoiceGrid.Item key={name} value={name.toLowerCase()}>
          <ChoiceGrid.Title>{name}</ChoiceGrid.Title>
          <ChoiceGrid.Description>For {name.toLowerCase()} use</ChoiceGrid.Description>
        </ChoiceGrid.Item>
      ))}
    </ChoiceGrid>
  )
}
