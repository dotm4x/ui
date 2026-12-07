import { Building, ChoiceList, Home } from '@rayscale/frontier'

export default function Media() {
  return (
    <ChoiceList aria-label="Address" defaultValue="home" style={{ inlineSize: '100%' }}>
      <ChoiceList.Item value="home">
        <ChoiceList.Media>
          <Home aria-hidden="true" />
        </ChoiceList.Media>
        <ChoiceList.Title>Home</ChoiceList.Title>
        <ChoiceList.Description>1 Example Street</ChoiceList.Description>
      </ChoiceList.Item>
      <ChoiceList.Item value="office">
        <ChoiceList.Media>
          <Building aria-hidden="true" />
        </ChoiceList.Media>
        <ChoiceList.Title>Office</ChoiceList.Title>
        <ChoiceList.Description>20 Sample Avenue</ChoiceList.Description>
      </ChoiceList.Item>
    </ChoiceList>
  )
}
