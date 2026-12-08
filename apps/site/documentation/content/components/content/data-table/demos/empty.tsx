import { DataTable } from '@dotm4x/ui'
import type { ColumnDef, DataTableFeatures } from '@dotm4x/ui'

interface Person {
  name: string
}

const columns: ColumnDef<DataTableFeatures, Person>[] = [{ accessorKey: 'name', header: 'Name' }]

export default function Empty() {
  return (
    <DataTable
      columns={columns}
      data={[]}
      emptyState="Nobody has joined yet."
      enablePagination={false}
    />
  )
}
