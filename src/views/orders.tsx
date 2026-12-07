"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import {
  type ColumnDef, type RowSelectionState, type SortingState, flexRender, getCoreRowModel, useReactTable,
} from "@tanstack/react-table"
import {
  ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Download, RefreshCw, Search, SearchX, ShoppingBag, Truck, CircleCheck, WifiOff,
} from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import {
  type DemoMode, type Fulfillment, type Order, type OrderPage, type OrderQuery, type PaymentStatus, type SortKey, ordersApi,
} from "@/lib/orders-api"
import { Initials, ListSkeleton, Status, type StatusTone } from "@/components/blocks"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

const PAY_TONE: Record<PaymentStatus, StatusTone> = { Paid: "neutral", Pending: "warning", Refunded: "danger" }
const FUL_TONE: Record<Fulfillment, StatusTone> = { Unfulfilled: "warning", Shipped: "primary", Delivered: "neutral" }
const TABS = ["All", "Unfulfilled", "Shipped", "Delivered", "Refunded"] as const
const EMPTY_TAB: Record<OrderQuery["status"], [string, string]> = {
  All: ["No orders", ""],
  Unfulfilled: ["You’re all caught up", "Every paid order has shipped. New orders will show up here."],
  Shipped: ["Nothing in transit", "Orders you mark as shipped appear here until they’re delivered."],
  Delivered: ["No delivered orders yet", "Orders move here once the courier confirms delivery."],
  Refunded: ["No refunds", "Refunded orders will be listed here."],
}
const peso = (v: number) => "₱" + v.toLocaleString("en-PH")
function when(d: Date) {
  const now = new Date()
  const days = Math.floor((new Date(now.toDateString()).getTime() - new Date(d.toDateString()).getTime()) / 86_400_000)
  const time = d.toLocaleTimeString("en-PH", { hour: "numeric", minute: "2-digit" })
  if (days === 0) return `Today, ${time}`
  if (days === 1) return `Yesterday, ${time}`
  return d.toLocaleDateString("en-PH", { month: "short", day: "numeric" })
}

/** Column visibility by width: cells carry Tailwind classes via column meta. */
type Meta = { className?: string; align?: "right" }

/**
 * Orders — TanStack Table in manual (server-side) mode on top of shadcn <Table>.
 * Phones: one card per order. 768px+: core columns. 1280px+: adds date, items, Ship. 1536px+: channel and email.
 */
export function OrdersView() {
  const params = useSearchParams()
  const router = useRouter()
  const demo = (params.get("demo") as DemoMode) ?? "normal" // ?demo=empty|error previews those states

  const [searchText, setSearchText] = React.useState("")
  const [search, setSearch] = React.useState("")
  const [status, setStatus] = React.useState<OrderQuery["status"]>("All")
  const [sorting, setSorting] = React.useState<SortingState>([{ id: "date", desc: true }])
  const [page, setPage] = React.useState(1)
  const [pageSize, setPageSize] = React.useState(10)
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({})

  const [data, setData] = React.useState<OrderPage | null>(null)
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState(false)
  const [tick, setTick] = React.useState(0)
  const reload = () => setTick((t) => t + 1)

  React.useEffect(() => {
    const ctrl = new AbortController()
    setLoading(true); setError(false)
    const q: OrderQuery = {
      search, status, page, pageSize,
      sort: (sorting[0]?.id ?? "date") as SortKey, dir: sorting[0]?.desc === false ? "asc" : "desc",
    }
    ordersApi.list(q, ctrl.signal, demo)
      .then((d) => { setData(d); setLoading(false) })
      .catch((e) => { if (e.name !== "AbortError") { setError(true); setLoading(false) } })
    return () => ctrl.abort()
  }, [search, status, sorting, page, pageSize, demo, tick])

  // Debounced search
  React.useEffect(() => {
    const t = setTimeout(() => { setSearch(searchText); setPage(1) }, 300)
    return () => clearTimeout(t)
  }, [searchText])

  const rows = data?.rows ?? []
  const total = data?.total ?? 0
  const counts = data?.counts
  const noOrdersYet = counts?.All === 0 && !search
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const selectedIds = Object.keys(rowSelection).filter((k) => rowSelection[k]).map(Number)

  const sortHeader = (label: string, align?: "right") =>
    function SortHeader({ column }: { column: { getIsSorted: () => false | "asc" | "desc"; toggleSorting: (desc?: boolean) => void } }) {
      const s = column.getIsSorted()
      const Icon = s === "asc" ? ArrowUp : s === "desc" ? ArrowDown : ArrowUpDown
      return (
        <Button variant="ghost" size="sm" className={cn("-mx-2 h-8 px-2 font-medium", align === "right" && "ml-auto flex")}
          onClick={() => column.toggleSorting(s === "asc")}>
          {label} <Icon className={cn("size-3.5", !s && "opacity-40")} />
        </Button>
      )
    }

  const columns = React.useMemo<ColumnDef<Order>[]>(() => [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox aria-label="Select all on this page"
          checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
          onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)} />
      ),
      cell: ({ row }) => <Checkbox aria-label={`Select order ${row.original.number}`} checked={row.getIsSelected()} onCheckedChange={(v) => row.toggleSelected(!!v)} />,
      enableSorting: false, meta: { className: "w-10 pl-4" } satisfies Meta,
    },
    {
      id: "number", header: sortHeader("Order"),
      cell: ({ row }) => <><p className="tnum font-medium">{row.original.number}</p><p className="text-xs whitespace-nowrap text-muted-foreground xl:hidden">{when(row.original.date)}</p></>,
    },
    { id: "date", header: sortHeader("Date"), cell: ({ row }) => <span className="whitespace-nowrap text-muted-foreground">{when(row.original.date)}</span>, meta: { className: "hidden xl:table-cell" } satisfies Meta },
    {
      id: "customer", header: sortHeader("Customer"),
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <Initials name={row.original.customer} size="sm" />
          <div><p className="font-medium whitespace-nowrap">{row.original.customer}</p><p className="hidden text-xs text-muted-foreground 2xl:block">{row.original.email}</p></div>
        </div>
      ),
    },
    { id: "channel", header: "Channel", enableSorting: false, cell: ({ row }) => <span className="whitespace-nowrap text-muted-foreground">{row.original.channel}</span>, meta: { className: "hidden 2xl:table-cell" } satisfies Meta },
    { id: "items", header: sortHeader("Items", "right"), cell: ({ row }) => <span className="tnum">{row.original.items}</span>, meta: { className: "hidden xl:table-cell", align: "right" } satisfies Meta },
    { id: "payment", header: "Payment", enableSorting: false, cell: ({ row }) => <Status tone={PAY_TONE[row.original.payment]}>{row.original.payment}</Status> },
    { id: "fulfillment", header: "Fulfillment", enableSorting: false, cell: ({ row }) => <Status tone={FUL_TONE[row.original.fulfillment]}>{row.original.fulfillment}</Status> },
    { id: "total", header: sortHeader("Total", "right"), cell: ({ row }) => <span className="tnum font-semibold whitespace-nowrap">{peso(row.original.total)}</span>, meta: { align: "right" } satisfies Meta },
    {
      id: "action", header: () => <span className="sr-only">Actions</span>, enableSorting: false,
      cell: ({ row }) => row.original.fulfillment === "Unfulfilled" && row.original.payment === "Paid"
        ? <Button variant="ghost" size="sm" onClick={() => shipIds([row.original.id])}><Truck /> Ship</Button> : null,
      meta: { className: "hidden xl:table-cell pr-4", align: "right" } satisfies Meta,
    },
  // eslint-disable-next-line react-hooks/exhaustive-deps
  ], [])

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: rows, columns, getRowId: (r) => String(r.id),
    state: { sorting, rowSelection },
    manualSorting: true, manualPagination: true, enableRowSelection: true,
    onSortingChange: (u) => { setSorting(u); setPage(1) },
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
  })

  async function shipIds(ids: number[]) {
    await ordersApi.markShipped(ids)
    setRowSelection({}); reload()
    toast.success(ids.length === 1 ? "Order marked as shipped" : `${ids.length} orders marked as shipped`)
  }
  function setTab(s: OrderQuery["status"]) { setStatus(s); setPage(1); setRowSelection({}) }
  function clearFilters() { setSearchText(""); setSearch(""); setTab("All") }

  const exitPreview = demo !== "normal" && <Button variant="outline" onClick={() => router.push("/orders")}>Exit preview</Button>

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-5xl leading-none">Orders</h1>
          <p className="mt-2 text-muted-foreground">
            {error ? "Couldn’t load orders" : noOrdersYet ? "Your first order will show up here" : counts ? <><span className="tnum">{counts.Unfulfilled}</span> waiting to ship</> : <Skeleton className="inline-block h-4 w-36 align-middle" />}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={reload} disabled={loading}><RefreshCw className={loading ? "animate-spin" : ""} /> Refresh</Button>
          <Button variant="outline" onClick={() => toast.success("Export ready", { description: `${selectedIds.length || total} orders saved to orders.csv.` })}><Download /> Export</Button>
        </div>
      </div>

      <Card className="min-w-0 gap-0 py-0">
        {!noOrdersYet && !error && (
          <>
            <div className="overflow-x-auto border-b px-3 pt-3 pb-3">
              <Tabs value={status} onValueChange={(v) => setTab(v as OrderQuery["status"])}>
                <TabsList aria-label="Order status">
                  {TABS.map((t) => (
                    <TabsTrigger key={t} value={t} className="gap-2">
                      {t}<span className="tnum rounded bg-background/70 px-1.5 text-xs text-muted-foreground group-data-[state=active]:text-foreground">{counts?.[t] ?? "–"}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
            {selectedIds.length ? (
              <div className="flex flex-wrap items-center gap-2 bg-secondary px-4 py-2.5 text-secondary-foreground">
                <span className="tnum mr-auto text-sm font-medium">{selectedIds.length} selected</span>
                <Button size="sm" onClick={() => shipIds(selectedIds)}><Truck /> Mark shipped</Button>
                <Button size="sm" variant="ghost" onClick={() => toast.success("Export ready", { description: `${selectedIds.length} orders saved to orders.csv.` })}>Export</Button>
                <Button size="sm" variant="ghost" onClick={() => setRowSelection({})}>Clear</Button>
              </div>
            ) : (
              <div className="px-4 py-3">
                <div className="relative max-w-sm">
                  <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input type="search" placeholder="Order number, name or email" aria-label="Search orders" className="h-10 pl-9"
                    value={searchText} onChange={(e) => setSearchText(e.target.value)} />
                </div>
              </div>
            )}
          </>
        )}

        {error ? (
          <EmptyBlock icon={WifiOff} tone="danger" title="Orders didn’t load" message="The server didn’t respond. Your orders are safe. Check your connection, then try again.">
            <Button onClick={reload}><RefreshCw /> Try again</Button>{exitPreview}
          </EmptyBlock>
        ) : !loading && noOrdersYet ? (
          <EmptyBlock icon={ShoppingBag} title="No orders yet" message="When customers buy from your store, their orders show up here. Share your store link to get the first one.">
            <Button onClick={() => { navigator.clipboard?.writeText("https://hirayastore.ph").catch(() => {}); toast.success("Store link copied", { description: "hirayastore.ph is ready to paste." }) }}>Copy store link</Button>{exitPreview}
          </EmptyBlock>
        ) : !loading && total === 0 && search ? (
          <EmptyBlock icon={SearchX} tone="neutral" title={`No orders match “${search}”`} message="Check the spelling, or search by order number like 1042.">
            <Button variant="outline" onClick={clearFilters}>Clear search</Button>
          </EmptyBlock>
        ) : !loading && total === 0 ? (
          <EmptyBlock icon={CircleCheck} tone="neutral" title={EMPTY_TAB[status][0]} message={EMPTY_TAB[status][1]}>
            <Button variant="outline" onClick={() => setTab("All")}>Show all orders</Button>
          </EmptyBlock>
        ) : (
          <div aria-busy={loading}>
            {loading && <span className="sr-only" role="status">Loading orders</span>}

            {/* Phones */}
            <div className="border-t md:hidden">
              {loading ? <ListSkeleton rows={6} inset /> : (
                <ul className="divide-y">
                  {rows.map((o) => {
                    const sel = !!rowSelection[String(o.id)]
                    return (
                      <li key={o.id} className={cn("flex gap-3 px-4 py-4", sel && "bg-secondary")}>
                        <Checkbox className="mt-1" checked={sel} aria-label={`Select order ${o.number}`}
                          onCheckedChange={(v) => setRowSelection((s) => ({ ...s, [String(o.id)]: !!v }))} />
                        <div className="min-w-0 flex-1">
                          <div className="flex justify-between gap-3"><span className="tnum font-semibold">{o.number}</span><span className="tnum font-semibold">{peso(o.total)}</span></div>
                          <p className="mt-0.5 truncate text-sm">{o.customer}</p>
                          <p className="text-xs text-muted-foreground">{when(o.date)}, {o.items} {o.items === 1 ? "item" : "items"}</p>
                          <div className="mt-2.5 flex flex-wrap gap-1.5"><Status tone={PAY_TONE[o.payment]}>{o.payment}</Status><Status tone={FUL_TONE[o.fulfillment]}>{o.fulfillment}</Status></div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            {/* Tablets & desktops */}
            <div className="hidden md:block">
              <Table>
                <TableHeader className="bg-muted/50">
                  {table.getHeaderGroups().map((hg) => (
                    <TableRow key={hg.id} className="hover:bg-transparent">
                      {hg.headers.map((h) => {
                        const m = h.column.columnDef.meta as Meta | undefined
                        return <TableHead key={h.id} className={cn(m?.className, m?.align === "right" && "text-right")}>{flexRender(h.column.columnDef.header, h.getContext())}</TableHead>
                      })}
                    </TableRow>
                  ))}
                </TableHeader>
                <TableBody>
                  {loading
                    ? Array.from({ length: Math.min(pageSize, 10) }, (_, i) => (
                      <TableRow key={i} aria-hidden="true">
                        {table.getVisibleLeafColumns().map((c) => {
                          const m = c.columnDef.meta as Meta | undefined
                          return (
                            <TableCell key={c.id} className={cn("h-14", m?.className)}>
                              {c.id === "customer" ? <div className="flex items-center gap-3"><Skeleton className="size-8 rounded-full" /><Skeleton className="h-3 w-28" /></div>
                                : c.id === "select" ? <Skeleton className="size-4" />
                                : c.id === "action" ? null
                                : <Skeleton className={cn("h-3", c.id === "payment" || c.id === "fulfillment" ? "h-6 w-20" : "w-16", m?.align === "right" && "ml-auto")} />}
                            </TableCell>
                          )
                        })}
                      </TableRow>
                    ))
                    : table.getRowModel().rows.map((row) => (
                      <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                        {row.getVisibleCells().map((cell) => {
                          const m = cell.column.columnDef.meta as Meta | undefined
                          return <TableCell key={cell.id} className={cn("h-14", m?.className, m?.align === "right" && "text-right")}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                        })}
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {data && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 text-sm">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <span className="tnum">Showing {(page - 1) * pageSize + 1}–{Math.min(total, page * pageSize)} of {total}</span>
                  <div className="hidden items-center gap-2 sm:flex">
                    <span>Rows</span>
                    <Select value={String(pageSize)} onValueChange={(v) => { setPageSize(Number(v)); setPage(1) }}>
                      <SelectTrigger size="sm" className="w-[70px]" aria-label="Rows per page"><SelectValue /></SelectTrigger>
                      <SelectContent>{[10, 25, 50].map((n) => <SelectItem key={n} value={String(n)}>{n}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                </div>
                <nav className="flex items-center gap-1" aria-label="Pagination">
                  <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}><ChevronLeft /><span className="sr-only sm:not-sr-only">Previous</span></Button>
                  <span className="tnum px-2 text-muted-foreground">Page {page} of {pages}</span>
                  <Button variant="outline" size="sm" disabled={page >= pages} onClick={() => setPage(page + 1)}><span className="sr-only sm:not-sr-only">Next</span><ChevronRight /></Button>
                </nav>
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  )
}

function EmptyBlock({ icon: Icon, tone = "primary", title, message, children }: {
  icon: React.ElementType; tone?: "primary" | "neutral" | "danger"; title: string; message: string; children?: React.ReactNode
}) {
  return (
    <Empty className="border-t py-16">
      <EmptyHeader>
        <EmptyMedia variant="icon" className={cn("size-12 rounded-xl [&_svg]:size-5",
          tone === "primary" && "bg-secondary text-primary", tone === "neutral" && "bg-muted text-muted-foreground", tone === "danger" && "bg-danger-soft text-destructive")}>
          <Icon />
        </EmptyMedia>
        <EmptyTitle className="font-serif text-2xl font-normal">{title}</EmptyTitle>
        {message && <EmptyDescription>{message}</EmptyDescription>}
      </EmptyHeader>
      <EmptyContent className="flex-row justify-center">{children}</EmptyContent>
    </Empty>
  )
}
