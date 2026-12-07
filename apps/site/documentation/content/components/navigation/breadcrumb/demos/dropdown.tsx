import { Breadcrumb } from '@rayscale/frontier'

export default function Dropdown() {
  return (
    <Breadcrumb>
      <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
      <Breadcrumb.Dropdown label="Projects">
        <Breadcrumb.DropdownItem href="#">Design system</Breadcrumb.DropdownItem>
        <Breadcrumb.DropdownItem href="#">Website</Breadcrumb.DropdownItem>
        <Breadcrumb.DropdownItem href="#">Mobile app</Breadcrumb.DropdownItem>
      </Breadcrumb.Dropdown>
      <Breadcrumb.Item current>Design system</Breadcrumb.Item>
    </Breadcrumb>
  )
}
