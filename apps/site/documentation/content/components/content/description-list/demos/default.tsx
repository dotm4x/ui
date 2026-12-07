import { DescriptionList } from '@rayscale/frontier'

export default function Default() {
  return (
    <DescriptionList.Root divided>
      <DescriptionList.Item>
        <DescriptionList.Term>Customer</DescriptionList.Term>
        <DescriptionList.Details>Ada Lovelace</DescriptionList.Details>
      </DescriptionList.Item>
      <DescriptionList.Item>
        <DescriptionList.Term>Total</DescriptionList.Term>
        <DescriptionList.Details>$1,240.00</DescriptionList.Details>
      </DescriptionList.Item>
    </DescriptionList.Root>
  )
}
