"use client"

import * as React from "react"
import Link from "next/link"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Download, Plus, RefreshCw, TriangleAlert, Truck } from "lucide-react"
import { toast } from "sonner"
import { useAuth } from "@/components/providers"
import { Initials, ListSkeleton, Notice, StatCard, StatCardSkeleton, Status, type StatusTone, ChartSkeleton } from "@/components/blocks"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

type Range = "7d" | "30d" | "12m"
type OrderStatus = "Paid" | "Pending" | "Shipped" | "Refunded"
interface Order { id: string; customer: string; items: number; total: number; status: OrderStatus; date: string }

const STATUS_TONE: Record<OrderStatus, StatusTone> = { Paid: "success", Pending: "warning", Shipped: "primary", Refunded: "danger" }
const peso = (v: number) => "₱" + v.toLocaleString("en-PH", { maximumFractionDigits: 0 })
const compact = (v: number) => "₱" + Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(v)

const SERIES: Record<Range, { label: string; revenue: number }[]> = {
  "7d": [["Wed", 38200], ["Thu", 41800], ["Fri", 52600], ["Sat", 67400], ["Sun", 59100], ["Mon", 36900], ["Tue", 44300]].map(([label, revenue]) => ({ label: label as string, revenue: revenue as number })),
  "30d": [["Wk 1", 248000], ["Wk 2", 281500], ["Wk 3", 266200], ["Wk 4", 312900], ["Wk 5", 171400]].map(([label, revenue]) => ({ label: label as string, revenue: revenue as number })),
  "12m": [612, 584, 701, 688, 742, 806, 779, 851, 902, 968, 1142, 1280].map((k, i) => ({ label: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i], revenue: k * 1000 })),
}
const chartConfig = { revenue: { label: "Revenue", color: "var(--chart-1)" } } satisfies ChartConfig

const TOP = [
  { name: "Rattan tote bag", sold: 312, stock: 4 },
  { name: "Abaca table runner", sold: 248, stock: 56 },
  { name: "Capiz shell lamp", sold: 191, stock: 23 },
  { name: "Woven placemats, set of 4", sold: 164, stock: 87 },
]

export function DashboardView() {
  const { user } = useAuth()
  const [loading, setLoading] = React.useState(true)
  const [range, setRange] = React.useState<Range>("12m")
  const [orders, setOrders] = React.useState<Order[]>([
    { id: "#1048", customer: "Miguel Santos", items: 3, total: 4250, status: "Paid", date: "Today, 5:41 AM" },
    { id: "#1047", customer: "Bea Lim", items: 1, total: 1890, status: "Pending", date: "Today, 2:12 AM" },
    { id: "#1046", customer: "Carlo Mendoza", items: 5, total: 9760, status: "Shipped", date: "Yesterday" },
    { id: "#1045", customer: "Joanna Cruz", items: 2, total: 3120, status: "Paid", date: "Yesterday" },
    { id: "#1044", customer: "Paolo Villanueva", items: 1, total: 2450, status: "Refunded", date: "Nov 30" },
  ])

  /** Simulated fetch. Replace with your API calls. */
  const load = React.useCallback(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 1400)
    return () => clearTimeout(t)
  }, [])
  React.useEffect(() => load(), [load])

  const [greeting, today] = React.useMemo(() => {
    const d = new Date(), h = d.getHours()
    return [h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening",
      d.toLocaleDateString("en-PH", { weekday: "long", month: "long", day: "numeric" })]
  }, [])
  const data = SERIES[range]
  const total = data.reduce((a, d) => a + d.revenue, 0)

  function ship(o: Order) {
    const prev = o.status
    setOrders((l) => l.map((x) => (x.id === o.id ? { ...x, status: "Shipped" } : x)))
    toast.success(`Order ${o.id} marked as shipped`, {
      action: { label: "Undo", onClick: () => setOrders((l) => l.map((x) => (x.id === o.id ? { ...x, status: prev } : x))) },
    })
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{today}</p>
          <h1 className="mt-1 font-serif text-5xl leading-none">{greeting}, {user?.name.split(" ")[0]}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="icon" aria-label="Refresh data" onClick={load} disabled={loading}>
            <RefreshCw className={loading ? "animate-spin" : ""} />
          </Button>
          <Button variant="outline" onClick={() => toast.success("Report exported", { description: "sales-dec-2026.csv is in your downloads." })}>
            <Download /> Export
          </Button>
          <Button><Plus /> Add product</Button>
        </div>
      </div>

      <Notice tone="warning" title="Rattan tote bag is almost sold out" dismissible actions={<Button size="sm" variant="outline">Restock</Button>}>
        Only 4 left. It sold 312 units this month, so restock before the holiday sale on Dec 12.
      </Notice>

      {loading && <span className="sr-only" role="status">Loading dashboard</span>}

      <section aria-label="Key metrics" aria-busy={loading} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {loading ? Array.from({ length: 4 }, (_, i) => <StatCardSkeleton key={i} />) : (
          <>
            <StatCard label="Revenue this month" value="₱1.28M" delta={12.1} period="vs November" trend={[62, 58, 70, 69, 74, 81, 78, 85, 90, 97, 114, 128]} />
            <StatCard label="Orders" value="1,046" delta={8.4} period="vs November" trend={[40, 44, 41, 52, 49, 57, 61, 60, 66, 72]} />
            <StatCard label="New customers" value="184" delta={-3.2} period="vs November" trend={[22, 25, 21, 24, 20, 19, 21, 18, 19, 17]} />
            <StatCard label="Refund rate" value="1.4%" delta={-0.6} period="vs November" invert trend={[2.4, 2.2, 2.3, 2, 1.9, 1.8, 1.7, 1.6, 1.5, 1.4]} />
          </>
        )}
      </section>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="min-w-0 xl:col-span-2">
          <CardHeader>
            <CardTitle className="font-serif text-2xl font-normal">Revenue</CardTitle>
            <CardDescription className="tnum">{loading ? "Loading…" : `${peso(total)} in this period`}</CardDescription>
            <CardAction>
              <Tabs value={range} onValueChange={(v) => setRange(v as Range)}>
                <TabsList aria-label="Date range">
                  <TabsTrigger value="7d">7d</TabsTrigger><TabsTrigger value="30d">30d</TabsTrigger><TabsTrigger value="12m">12m</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardAction>
          </CardHeader>
          <CardContent>
            {loading ? <ChartSkeleton /> : (
              <ChartContainer config={chartConfig} className="aspect-auto h-64 w-full">
                <AreaChart data={data} margin={{ left: 4, right: 8, top: 8 }}>
                  <defs>
                    <linearGradient id="fillRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-revenue)" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="var(--color-revenue)" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
                  <YAxis tickLine={false} axisLine={false} width={52} tickFormatter={compact} />
                  <ChartTooltip cursor content={<ChartTooltipContent indicator="line" formatter={(v) => <span className="tnum font-medium">{peso(Number(v))}</span>} />} />
                  <Area dataKey="revenue" type="monotone" stroke="var(--color-revenue)" strokeWidth={2} fill="url(#fillRevenue)" isAnimationActive={false} />
                </AreaChart>
              </ChartContainer>
            )}
          </CardContent>
        </Card>

        {/* Goal: the one dark, woven card on the page */}
        <Card className="relative gap-0 overflow-hidden border-0 bg-loom py-0 text-white">
          <div className="weave h-14 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
          <CardContent className="flex flex-1 flex-col p-6 pt-2">
            <p className="font-serif text-2xl">December goal</p>
            <p className="text-sm text-white/60">₱1.5M target</p>
            {loading ? (
              <div className="mt-6 space-y-4" aria-hidden="true">
                <Skeleton className="h-14 w-32 bg-white/10" /><Skeleton className="h-2 bg-white/10" /><Skeleton className="h-3 w-4/5 bg-white/10" />
              </div>
            ) : (
              <>
                <p className="tnum mt-4 font-serif text-7xl leading-none">85%</p>
                <Progress value={85} aria-label="85% of December goal" className="mt-5 h-2 bg-white/12 [&>div]:bg-white" />
                <p className="mt-3 text-sm text-white/65">₱220,000 to go with 29 days left. Daily average needed: ₱7,600.</p>
                <dl className="mt-auto grid grid-cols-2 gap-3 pt-6">
                  {[["Avg. order", "₱1,224"], ["Conversion", "3.8%"]].map(([k, v]) => (
                    <div key={k} className="rounded-lg bg-white/7 p-3">
                      <dt className="text-xs text-white/55">{k}</dt>
                      <dd className="tnum mt-1 font-serif text-2xl">{v}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="min-w-0 gap-0 pb-0 xl:col-span-2">
          <CardHeader className="pb-4">
            <CardTitle className="font-serif text-2xl font-normal">Recent orders</CardTitle>
            <CardDescription>Newest first</CardDescription>
            <CardAction><Button asChild variant="outline" size="sm"><Link href="/orders">View all</Link></Button></CardAction>
          </CardHeader>
          {loading ? <div className="border-t"><ListSkeleton rows={5} inset /></div> : (
            <>
              {/* Phones */}
              <ul className="divide-y border-t sm:hidden">
                {orders.map((o) => (
                  <li key={o.id} className="flex items-center gap-3 px-5 py-3.5">
                    <Initials name={o.customer} size="sm" />
                    <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{o.customer}</p><p className="tnum text-xs text-muted-foreground">{o.id}, {o.date}</p></div>
                    <div className="grid justify-items-end gap-1"><p className="tnum text-sm font-semibold">{peso(o.total)}</p><Status tone={STATUS_TONE[o.status]}>{o.status}</Status></div>
                  </li>
                ))}
              </ul>
              {/* Tablets and up */}
              <Table className="hidden sm:table">
                <TableHeader className="bg-muted/50">
                  <TableRow><TableHead className="pl-6">Order</TableHead><TableHead>Customer</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Total</TableHead><TableHead className="pr-6"><span className="sr-only">Actions</span></TableHead></TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((o) => (
                    <TableRow key={o.id}>
                      <TableCell className="pl-6"><p className="tnum font-medium">{o.id}</p><p className="text-xs text-muted-foreground">{o.date}</p></TableCell>
                      <TableCell><div className="flex items-center gap-3"><Initials name={o.customer} size="sm" /><div><p className="font-medium">{o.customer}</p><p className="text-xs text-muted-foreground">{o.items} {o.items === 1 ? "item" : "items"}</p></div></div></TableCell>
                      <TableCell><Status tone={STATUS_TONE[o.status]}>{o.status}</Status></TableCell>
                      <TableCell className="tnum text-right font-semibold">{peso(o.total)}</TableCell>
                      <TableCell className="pr-6 text-right">{o.status === "Paid" && <Button variant="ghost" size="sm" onClick={() => ship(o)}><Truck /> Ship</Button>}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </>
          )}
        </Card>

        <Card className="min-w-0">
          <CardHeader><CardTitle className="font-serif text-2xl font-normal">Best sellers</CardTitle><CardDescription>Units sold this month</CardDescription></CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-6" aria-hidden="true">{Array.from({ length: 4 }, (_, i) => <div key={i} className="space-y-2.5"><Skeleton className="h-3 w-3/5" /><Skeleton className="h-1.5" /><Skeleton className="h-2.5 w-1/4" /></div>)}</div>
            ) : (
              <ul className="space-y-5">
                {TOP.map((p) => (
                  <li key={p.name}>
                    <div className="flex items-baseline justify-between gap-3 text-sm"><span className="truncate">{p.name}</span><span className="tnum font-semibold">{p.sold}</span></div>
                    <Progress value={(p.sold / TOP[0].sold) * 100} className="mt-2 h-1.5" aria-label={`${p.name} sales`} />
                    {p.stock < 10
                      ? <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-destructive"><TriangleAlert className="size-3.5" /> {p.stock} left in stock</p>
                      : <p className="mt-1.5 text-xs text-muted-foreground">{p.stock} in stock</p>}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
