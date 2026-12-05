import { Button, type ColumnDef, DataTable, type DataTableFeatures } from '@rayscale/frontier'

interface Member {
  name: string
  role: string
}

const members: Member[] = Array.from({ length: 12 }, (_, index) => ({
  name: `Member ${String(index + 1)}`,
  role: index % 3 === 0 ? 'Admin' : 'Editor',
}))

const columns: ColumnDef<DataTableFeatures, Member>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'role', header: 'Role' },
]

export default function Demo() {
  return (
    <DataTable
      enableRowSelection
      columns={columns}
      data={members}
      filterColumn="name"
      noResultsDescription="Try another name."
      pageSize={5}
      pageSizeOptions={[5, 10]}
      toolbar={(table) => (
        <Button
          variant="outline"
          onClick={() => {
            table.resetRowSelection()
          }}
        >
          Clear selection
        </Button>
      )}
    />
  )
}
