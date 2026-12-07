import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from '@tanstack/react-table'
import { ArrowDown, ArrowUp, Inbox } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { DataTablePagination } from './DataTablePagination'
import { DataTableSkeleton } from './DataTableSkeleton'
import { EmptyState } from './EmptyState'
import { ErrorState } from './ErrorState'

interface DataTableProps<T> {
  // TanStack column helpers infer a different value type per column.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: ColumnDef<T, any>[]
  query: { data: T[] | undefined; isPending: boolean; error: unknown; refetch: () => unknown }
  empty?: ReactNode
  pageSize?: number
}

/** Renders loading, error, empty and data states for a list query. Memoize `columns`. */
export function DataTable<T>({ columns, query, empty, pageSize = 10 }: DataTableProps<T>) {
  if (query.isPending) return <DataTableSkeleton columns={columns.length} />
  if (!query.data) return <ErrorState error={query.error} onRetry={() => void query.refetch()} />
  return <LoadedTable columns={columns} data={query.data} empty={empty} pageSize={pageSize} />
}

interface LoadedTableProps<T> {
  columns: DataTableProps<T>['columns']
  data: T[]
  empty: ReactNode
  pageSize: number
}

function LoadedTable<T>({ columns, data, empty, pageSize }: LoadedTableProps<T>) {
  const { t } = useTranslation()
  const [sorting, setSorting] = useState<SortingState>([])
  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    initialState: { pagination: { pageSize } },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  if (data.length === 0) return empty ?? <EmptyState icon={Inbox} title={t('table.empty')} />

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-xl border bg-card">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id}>
                {group.headers.map((header) => {
                  const label = flexRender(header.column.columnDef.header, header.getContext())
                  const sorted = header.column.getIsSorted()
                  return (
                    <TableHead
                      key={header.id}
                      className="h-12 px-4"
                      aria-sort={sorted ? (sorted === 'asc' ? 'ascending' : 'descending') : undefined}
                    >
                      {header.isPlaceholder ? null : header.column.getCanSort() ? (
                        <button
                          type="button"
                          className="inline-flex items-center gap-1 hover:text-foreground"
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {label}
                          {sorted === 'asc' && <ArrowUp className="size-3.5" aria-hidden />}
                          {sorted === 'desc' && <ArrowDown className="size-3.5" aria-hidden />}
                        </button>
                      ) : (
                        label
                      )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className="px-4 py-3">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {table.getPageCount() > 1 && <DataTablePagination table={table} />}
    </div>
  )
}
