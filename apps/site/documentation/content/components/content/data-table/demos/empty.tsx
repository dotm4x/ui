import { DataTable } from '@rayscale/frontier'
import type { ColumnDef, DataTableFeatures } from '@rayscale/frontier'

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
