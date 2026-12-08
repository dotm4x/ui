import { Pagination } from '@dotm4x/ui'

export default function Disabled() {
  return <Pagination page={3} pageCount={10} disabled aria-label="Results pages" />
}
