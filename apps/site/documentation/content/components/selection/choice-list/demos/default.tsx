import { ChoiceList } from '@rayscale/frontier'

export default function Default() {
  return (
    <ChoiceList aria-label="Delivery" defaultValue="standard" style={{ inlineSize: '100%' }}>
      <ChoiceList.Item value="standard">
        <ChoiceList.Title>Standard</ChoiceList.Title>
        <ChoiceList.Description>5 days, free</ChoiceList.Description>
      </ChoiceList.Item>
      <ChoiceList.Item value="express">
        <ChoiceList.Title>Express</ChoiceList.Title>
        <ChoiceList.Description>2 days, $12.00</ChoiceList.Description>
      </ChoiceList.Item>
    </ChoiceList>
  )
}
