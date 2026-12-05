import { DataTable } from '@rayscale/frontier'
import type { ColumnDef, DataTableFeatures } from '@rayscale/frontier'

interface Person {
  name: string
  role: string
}

const columns: ColumnDef<DataTableFeatures, Person>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'role', header: 'Role' },
]

export default function Minimal() {
  return (
    <DataTable
      columns={columns}
      data={[
        { name: 'Ana', role: 'Designer' },
        { name: 'Jorge', role: 'Engineer' },
      ]}
      enableColumnVisibility={false}
      enablePagination={false}
    />
  )
}
