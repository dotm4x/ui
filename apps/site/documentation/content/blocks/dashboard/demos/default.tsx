import {
  Box,
  Button,
  Chart,
  type ColumnDef,
  Command,
  DataTable,
  DataTableColumnHeader,
  type DataTableFeatures,
  type DateRange,
  DateRangePicker,
  Home,
  Search,
  ShoppingCart,
  Sidebar,
  Stat,
} from '@rayscale/frontier'
import { useState } from 'react'

interface Order {
  id: string
  customer: string
  date: Date
  status: string
  amount: number
}

const customers = [
  'Ada Lovelace',
  'Grace Hopper',
  'Alan Turing',
  'Katherine Johnson',
  'Linus Pauling',
]
const statuses = ['Paid', 'Paid', 'Pending', 'Paid', 'Refunded']

// Made up, but always the same, so that the page draws alike on the server and in the browser.
const orders: Order[] = Array.from({ length: 90 }, (_, index) => ({
  id: `#${String(1040 + index)}`,
  customer: customers[(index * 3) % customers.length] ?? '',
  date: new Date(2026, 8, index + 1),
  status: statuses[(index * 7) % statuses.length] ?? '',
  amount: 40 + ((index * 53) % 460),
}))

const money = (value: number) => `$${value.toLocaleString('en-US')}`

const columns: ColumnDef<DataTableFeatures, Order>[] = [
  {
    accessorKey: 'id',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Order" />,
    sortFn: 'alphanumeric',
  },
  {
    accessorKey: 'customer',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Customer" />,
    sortFn: 'text',
  },
  {
    accessorKey: 'status',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
    sortFn: 'text',
  },
  {
    accessorKey: 'amount',
    cell: ({ row }) => money(row.original.amount),
    header: ({ column }) => <DataTableColumnHeader column={column} title="Amount" />,
    sortFn: 'alphanumeric',
  },
]

const views = [
  { value: 'overview', label: 'Overview', icon: <Home aria-hidden="true" /> },
  { value: 'orders', label: 'Orders', icon: <ShoppingCart aria-hidden="true" /> },
]

function total(list: Order[]) {
  return list.reduce((sum, order) => sum + (order.status === 'Paid' ? order.amount : 0), 0)
}

function byWeek(list: Order[]) {
  const weeks = new Map<string, number>()

  for (const order of list) {
    const monday = new Date(order.date)
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7))
    const week = monday.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

    weeks.set(week, (weeks.get(week) ?? 0) + (order.status === 'Paid' ? order.amount : 0))
  }

  return [...weeks].map(([week, revenue]) => ({ week, revenue }))
}

// The same frame as the sidebar examples. Full screen, it has no edges.
const frame = {
  inlineSize: '100%',
  blockSize: 'var(--block-height, 40rem)',
  border: 'var(--block-border, var(--frontier-border-width) solid var(--frontier-color-border))',
  borderRadius: 'var(--block-radius, var(--frontier-radius-lg))',
  overflow: 'hidden',
}

export default function Dashboard() {
  const [view, setView] = useState('overview')
  const [search, setSearch] = useState(false)
  const [range, setRange] = useState<DateRange>({
    start: new Date(2026, 9, 1),
    end: new Date(2026, 9, 31),
  })
  const shown = orders.filter(
    (order) =>
      (!range.start || order.date >= range.start) && (!range.end || order.date <= range.end),
  )
  const paid = shown.filter((order) => order.status === 'Paid')
  const title = views.find((item) => item.value === view)?.label

  return (
    <div style={frame}>
      <Sidebar contained label="Store">
        <Sidebar.Header>
          <Sidebar.Brand icon={<Box aria-hidden="true" />}>Acme</Sidebar.Brand>
        </Sidebar.Header>
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.GroupContent>
              <Sidebar.Menu>
                {views.map((item) => (
                  <Sidebar.MenuItem key={item.value}>
                    <Sidebar.Item
                      href={`#${item.value}`}
                      icon={item.icon}
                      active={view === item.value}
                      onClick={(event) => {
                        event.preventDefault()
                        setView(item.value)
                      }}
                    >
                      {item.label}
                    </Sidebar.Item>
                  </Sidebar.MenuItem>
                ))}
              </Sidebar.Menu>
            </Sidebar.GroupContent>
          </Sidebar.Group>
        </Sidebar.Content>
        <Sidebar.Footer>
          <Sidebar.Trigger />
        </Sidebar.Footer>
        <Sidebar.Inset>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--frontier-spacing-6)',
              blockSize: '100%',
              minInlineSize: 0,
              overflow: 'auto',
              padding: 'var(--frontier-spacing-4)',
              boxSizing: 'border-box',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--frontier-spacing-2)' }}>
              <h3 style={{ margin: 0, marginInlineEnd: 'auto' }}>{title}</h3>
              <Button
                variant="outline"
                onClick={() => {
                  setSearch(true)
                }}
              >
                <Search aria-hidden="true" />
                Search
              </Button>
              <DateRangePicker aria-label="Dates" value={range} onValueChange={setRange} />
            </div>
            {view === 'overview' && (
              <>
                <div
                  style={{
                    display: 'grid',
                    gap: 'var(--frontier-spacing-4)',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(9rem, 1fr))',
                  }}
                >
                  <Stat>
                    <Stat.Label>Revenue</Stat.Label>
                    <Stat.Value
                      value={total(shown)}
                      format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                      locale="en-US"
                    />
                  </Stat>
                  <Stat>
                    <Stat.Label>Orders</Stat.Label>
                    <Stat.Value value={shown.length} locale="en-US" />
                  </Stat>
                  <Stat>
                    <Stat.Label>Average order</Stat.Label>
                    <Stat.Value
                      value={paid.length === 0 ? 0 : Math.round(total(shown) / paid.length)}
                      format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                      locale="en-US"
                    />
                  </Stat>
                </div>
                <Chart data={byWeek(shown)} xKey="week" config={{ revenue: { label: 'Revenue' } }}>
                  <Chart.Plot aria-label="Revenue by week">
                    <Chart.Grid />
                    <Chart.XAxis />
                    <Chart.YAxis tickFormat={money} />
                    <Chart.Area dataKey="revenue" />
                    <Chart.Tooltip valueFormat={money} />
                  </Chart.Plot>
                </Chart>
              </>
            )}
            <DataTable
              columns={columns}
              data={shown}
              filterColumn="customer"
              filterPlaceholder="Filter customers"
            />
          </div>
        </Sidebar.Inset>
      </Sidebar>
      <Command.Dialog
        open={search}
        onOpenChange={setSearch}
        items={views.map(({ value, label, icon }) => ({
          value,
          label,
          icon,
          onSelect: () => {
            setView(value)
          },
        }))}
      />
    </div>
  )
}
