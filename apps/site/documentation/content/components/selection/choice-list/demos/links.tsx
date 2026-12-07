import { ChoiceList } from '@rayscale/frontier'

export default function Links() {
  return (
    <ChoiceList aria-label="Pages" style={{ inlineSize: '100%' }}>
      <ChoiceList.Item href="/documentation/installation" aria-label="Installation">
        <ChoiceList.Title>Installation</ChoiceList.Title>
        <ChoiceList.Description>Add Frontier to your project</ChoiceList.Description>
      </ChoiceList.Item>
      <ChoiceList.Item href="/documentation/theming" aria-label="Theming">
        <ChoiceList.Title>Theming</ChoiceList.Title>
        <ChoiceList.Description>Make it look like yours</ChoiceList.Description>
      </ChoiceList.Item>
    </ChoiceList>
  )
}
