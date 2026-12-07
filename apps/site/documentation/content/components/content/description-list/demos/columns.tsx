import { DescriptionList } from '@rayscale/frontier'

export default function Demo() {
  return (
    <DescriptionList columns={2} divided={false} orientation="vertical">
      <DescriptionList.Item>
        <DescriptionList.Term>Plan</DescriptionList.Term>
        <DescriptionList.Details>Team</DescriptionList.Details>
      </DescriptionList.Item>
      <DescriptionList.Item>
        <DescriptionList.Term>Seats</DescriptionList.Term>
        <DescriptionList.Details>12</DescriptionList.Details>
      </DescriptionList.Item>
      <DescriptionList.Item>
        <DescriptionList.Term>Renewal</DescriptionList.Term>
        <DescriptionList.Details>May 3</DescriptionList.Details>
      </DescriptionList.Item>
    </DescriptionList>
  )
}
