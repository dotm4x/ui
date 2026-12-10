import { ChoiceList } from '@dotm4x/ui'

export default function Links() {
  return (
    <ChoiceList aria-label="Pages" style={{ inlineSize: '100%' }}>
      <ChoiceList.Item href="/documentation/installation" aria-label="Installation">
        <ChoiceList.Title>Installation</ChoiceList.Title>
        <ChoiceList.Description>Add dotm4x/ui to a project</ChoiceList.Description>
      </ChoiceList.Item>
      <ChoiceList.Item href="/documentation/theming" aria-label="Theming">
        <ChoiceList.Title>Theming</ChoiceList.Title>
        <ChoiceList.Description>Change how it looks</ChoiceList.Description>
      </ChoiceList.Item>
    </ChoiceList>
  )
}
