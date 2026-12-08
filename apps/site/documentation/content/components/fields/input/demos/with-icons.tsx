import { AtSign, Input, Search } from '@dotm4x/ui'

export default function WithIcons() {
  return (
    <>
      <Input
        label="Search"
        type="search"
        placeholder="Search the documentation"
        leadingIcon={<Search />}
      />
      <Input label="Handle" placeholder="ana" leadingIcon={<AtSign />} />
    </>
  )
}
