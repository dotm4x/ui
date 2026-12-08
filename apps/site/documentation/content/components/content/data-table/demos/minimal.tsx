import { DataTable } from '@dotm4x/ui'
import type { ColumnDef, DataTableFeatures } from '@dotm4x/ui'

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
