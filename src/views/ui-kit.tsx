"use client"

import * as React from "react"
import Link from "next/link"
import { Boxes, Info, MoreHorizontal, Plus, RefreshCw, SearchX, Settings, Table2, WifiOff } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { ChartSkeleton, Initials, ListSkeleton, Notice, StatCard, StatCardSkeleton, Status } from "@/components/blocks"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

const SECTIONS = [
  ["typography", "Typography"], ["color", "Color"], ["buttons", "Buttons"], ["badges", "Badges & avatars"], ["cards", "Cards"],
  ["notifications", "Notifications"], ["dialogs", "Dialogs"], ["forms", "Form fields"], ["progress", "Progress"],
  ["skeletons", "Loading skeletons"], ["tables", "Tables"], ["empty", "Empty states"], ["errors", "Error pages"],
] as const

const TYPE = [
  { name: "Display", cls: "font-serif text-6xl leading-none", spec: "Instrument Serif 60/60", sample: "Run your store" },
  { name: "Heading 1", cls: "font-serif text-5xl leading-none", spec: "Instrument Serif 48/48", sample: "Good morning, Andrea" },
  { name: "Heading 2", cls: "font-serif text-3xl", spec: "Instrument Serif 30/36", sample: "Recent orders" },
  { name: "Card title", cls: "font-serif text-2xl", spec: "Instrument Serif 24/32", sample: "Best sellers" },
  { name: "Body", cls: "text-base", spec: "Onest 16/24", sample: "Orders placed before 2 PM ship the same day." },
  { name: "Small", cls: "text-sm", spec: "Onest 14/20", sample: "Used for table cells, labels and secondary text." },
  { name: "Caption", cls: "text-xs text-muted-foreground", spec: "Onest 12/16", sample: "Timestamps and helper captions" },
]
const TOKENS = [
  ["background", "foreground"], ["card", "card-foreground"], ["muted", "muted-foreground"], ["primary", "primary-foreground"],
  ["secondary", "secondary-foreground"], ["sidebar", "sidebar-foreground"], ["destructive", "background"], ["success-soft", "success"],
  ["warning-soft", "warning"], ["loom", "background"],
] as const

function Section({ id, title, intro, children, action }: { id: string; title: string; intro?: React.ReactNode; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-3xl leading-tight">{title}</h2>
          {intro && <p className="mt-1 max-w-[70ch] text-muted-foreground">{intro}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}

export function UiKitView() {
  const [real, setReal] = React.useState(false)
  const fire = (tone: "success" | "info" | "warning" | "error") => {
    const copy = {
      success: ["Product saved", "Abaca table runner is now live in your store."],
      info: ["New version available", "Reload to get the latest dashboard."],
      warning: ["Payout delayed", "Your bank is closed for the holiday. Expect it on Dec 26."],
      error: ["Payment failed", "Card ending 4412 was declined. Update it in Billing."],
    }[tone]
    toast[tone](copy[0], { description: copy[1] })
  }

  return (
    <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-10">
      <nav aria-label="UI kit sections" className="hidden lg:block">
        <ul className="sticky top-20 space-y-0.5 text-sm">
          {SECTIONS.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }) }}
              className="block rounded-md px-3 py-1.5 text-muted-foreground hover:bg-accent hover:text-foreground">{label}</a></li>
          ))}
        </ul>
      </nav>

      <div className="min-w-0 space-y-14">
        <header>
          <h1 className="font-serif text-5xl leading-none">UI kit</h1>
          <p className="mt-3 max-w-[70ch] text-muted-foreground">
            Every building block in this template. shadcn/ui components live in <code className="rounded bg-muted px-1.5 py-0.5 text-[13px]">components/ui</code>;
            the app-level pieces (stat cards, status pills, notices, skeleton layouts) are in <code className="rounded bg-muted px-1.5 py-0.5 text-[13px]">components/blocks.tsx</code>.
          </p>
        </header>

        <Section id="typography" title="Typography" intro="Instrument Serif for headings and figures, Onest for everything you read and click.">
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="py-0"><CardContent className="p-6"><p className="font-serif text-8xl leading-none">Aa</p><p className="mt-4 font-medium">Instrument Serif</p><p className="text-sm text-muted-foreground">Display, headings, KPI numbers. Regular and italic.</p></CardContent></Card>
            <Card className="py-0"><CardContent className="p-6"><p className="text-8xl leading-none font-medium">Aa</p><p className="mt-4 font-medium">Onest</p><p className="text-sm text-muted-foreground">Body, labels, tables, buttons. Variable 400–700.</p></CardContent></Card>
          </div>
          <Card className="py-0">
            <ul className="divide-y">
              {TYPE.map((t) => (
                <li key={t.name} className="grid gap-1 px-6 py-4 sm:grid-cols-[170px_minmax(0,1fr)] sm:items-baseline sm:gap-6">
                  <div className="text-xs text-muted-foreground"><p className="font-medium text-foreground">{t.name}</p>{t.spec}</div>
                  <p className={cn("truncate", t.cls)}>{t.sample}</p>
                </li>
              ))}
            </ul>
          </Card>
        </Section>

        <Section id="color" title="Color" intro="Live shadcn tokens for the current theme. Switch themes from the palette button in the header.">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
            {TOKENS.map(([bg, fg]) => (
              <div key={bg} className="flex min-h-20 flex-col justify-end rounded-lg border p-3 text-xs" style={{ background: `var(--${bg})`, color: `var(--${fg})` }}>
                <span className="font-semibold">{bg}</span><span className="opacity-80">on {fg}</span>
              </div>
            ))}
          </div>
          <div className="weave h-10 rounded-lg" aria-label="Weave pattern" />
          <p className="text-sm text-muted-foreground">The weave pattern (<code className="rounded bg-muted px-1 text-[13px]">.weave</code>) is the template’s signature. Use it once per screen.</p>
        </Section>

        <Section id="buttons" title="Buttons" intro="shadcn Button variants and sizes. The label says what happens.">
          <Card className="py-0"><CardContent className="space-y-5 p-6">
            <div className="flex flex-wrap gap-3">
              <Button>Save changes</Button><Button variant="secondary">Save draft</Button><Button variant="outline">Cancel</Button>
              <Button variant="ghost">Preview</Button><Button variant="link">Learn more</Button><Button variant="destructive">Delete product</Button>
              <Button disabled><Spinner /> Publishing</Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm"><Plus /> Small</Button><Button><Plus /> Default</Button><Button size="lg"><Plus /> Large</Button>
              <Tooltip><TooltipTrigger asChild><Button variant="outline" size="icon" aria-label="More options"><MoreHorizontal /></Button></TooltipTrigger><TooltipContent>More options</TooltipContent></Tooltip>
              <Tooltip><TooltipTrigger asChild><Button variant="ghost" size="icon" aria-label="Settings"><Settings /></Button></TooltipTrigger><TooltipContent>Settings</TooltipContent></Tooltip>
            </div>
            <ToggleGroup type="single" defaultValue="month" variant="outline" aria-label="Period">
              <ToggleGroupItem value="week">Week</ToggleGroupItem><ToggleGroupItem value="month">Month</ToggleGroupItem><ToggleGroupItem value="year">Year</ToggleGroupItem>
            </ToggleGroup>
          </CardContent></Card>
        </Section>

        <Section id="badges" title="Badges & avatars">
          <Card className="py-0"><CardContent className="space-y-5 p-6">
            <div><p className="mb-2 text-sm text-muted-foreground">Status pills (always with text)</p>
              <div className="flex flex-wrap gap-2"><Status>Draft</Status><Status tone="primary">Shipped</Status><Status tone="success">Paid</Status><Status tone="warning">Pending</Status><Status tone="danger">Refunded</Status></div></div>
            <div><p className="mb-2 text-sm text-muted-foreground">shadcn Badge</p>
              <div className="flex flex-wrap gap-2"><Badge>New</Badge><Badge variant="secondary">Bestseller</Badge><Badge variant="outline">Handmade</Badge><Badge variant="destructive">Out of stock</Badge></div></div>
            <div><p className="mb-2 text-sm text-muted-foreground">Avatars</p>
              <div className="flex flex-wrap items-center gap-4">
                <Initials name="Andrea Reyes" size="lg" /><Initials name="Miguel Santos" /><Initials name="Bea Lim" size="sm" />
                <div className="flex -space-x-2">
                  {["Carlo Mendoza", "Joanna Cruz", "Paolo Villanueva", "Rina Tan"].map((n) => <Initials key={n} name={n} size="sm" className="ring-2 ring-card" />)}
                  <span className="grid size-8 place-items-center rounded-full bg-muted text-xs font-semibold text-muted-foreground ring-2 ring-card">+8</span>
                </div>
              </div></div>
          </CardContent></Card>
        </Section>

        <Section id="cards" title="Cards" intro="Default card, a muted card for secondary content, and the woven loom card. Use the loom card once per page at most.">
          <div className="grid gap-4 md:grid-cols-3">
            <Card><CardHeader><CardTitle className="font-serif text-2xl font-normal">Default</CardTitle><CardDescription>Most content</CardDescription></CardHeader>
              <CardContent className="text-sm text-muted-foreground">Header with title and description, padded body, and a footer.</CardContent>
              <CardFooter><Button variant="link" className="px-0">Footer link</Button></CardFooter></Card>
            <Card className="bg-muted/60 shadow-none"><CardHeader><CardTitle className="font-serif text-2xl font-normal">Muted</CardTitle><CardDescription>Secondary or grouped</CardDescription></CardHeader>
              <CardContent className="text-sm text-muted-foreground">For side panels, previews, or to group a set of fields.</CardContent></Card>
            <Card className="gap-0 overflow-hidden border-0 bg-loom py-0 text-white">
              <div className="weave h-10" aria-hidden="true" />
              <CardContent className="p-6"><p className="font-serif text-2xl">Loom</p><p className="text-sm text-white/60">One highlight per page</p>
                <p className="mt-3 text-sm text-white/75">For a goal, a plan upgrade, or the number someone should act on.</p>
                <Button variant="secondary" className="mt-4">Upgrade plan</Button></CardContent>
            </Card>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard label="Stat card" value="₱1.28M" delta={12.1} period="vs November" trend={[3, 4, 3.5, 5, 4.8, 6, 7]} />
            <StatCard label="Inverted stat card" value="1.4%" delta={-0.6} period="lower is better" invert trend={[5, 4.5, 4.8, 3.9, 3.2, 2.8, 2.1]} />
          </div>
        </Section>

        <Section id="notifications" title="Notifications" intro="Inline notices for this page, toasts (Sonner) for the result of an action, and the bell feed for what happened while you were away.">
          <h3 className="pt-2 font-medium">Inline notices</h3>
          <div className="space-y-3">
            <Notice tone="info" title="Holiday shipping cut-off is Dec 20">Orders after that date ship on Dec 27.</Notice>
            <Notice tone="success" title="Store is live" dismissible>Customers can now find you at hirayastore.ph.</Notice>
            <Notice tone="warning" title="Payment method expires this month" dismissible actions={<Button size="sm" variant="outline">Update card</Button>}>Update your card before Dec 31 so payouts keep going through.</Notice>
            <Notice tone="danger" title="3 orders couldn’t be charged">The customers’ cards were declined. We emailed them a payment link.</Notice>
            <Alert><Info /><AlertTitle>shadcn Alert</AlertTitle><AlertDescription>The stock component is here too, for neutral messages.</AlertDescription></Alert>
          </div>
          <h3 className="pt-4 font-medium">Toasts</h3>
          <p className="text-sm text-muted-foreground">Sonner. They stack bottom right and close after 4 seconds.</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => fire("success")}>Success</Button>
            <Button variant="outline" onClick={() => fire("info")}>Info</Button>
            <Button variant="outline" onClick={() => fire("warning")}>Warning</Button>
            <Button variant="outline" onClick={() => fire("error")}>Error</Button>
            <Button variant="outline" onClick={() => toast("2 orders archived", { action: { label: "Undo", onClick: () => toast.success("2 orders restored") } })}>With undo</Button>
            <Button variant="outline" onClick={() => toast.promise(new Promise((r) => setTimeout(r, 1500)), { loading: "Exporting orders…", success: "Export ready", error: "Export failed" })}>Loading → done</Button>
          </div>
          <h3 className="pt-4 font-medium">Feed items</h3>
          <p className="text-sm text-muted-foreground">Rows used in the bell. Popover on desktop, bottom sheet on phones.</p>
          <Card className="max-w-md py-0">
            <ul className="divide-y">
              {[{ t: "New order #1048", b: "Miguel Santos ordered 3 items for ₱4,250", w: "2 min ago", r: false }, { t: "Payout sent", b: "₱182,400 was sent to your bank", w: "Yesterday", r: true }].map((n) => (
                <li key={n.t} className="flex gap-3 px-4 py-3">
                  <span className={cn("mt-0.5 grid size-9 shrink-0 place-items-center rounded-full", n.r ? "bg-muted text-muted-foreground" : "bg-secondary text-primary")}><Boxes className="size-4" /></span>
                  <span className="min-w-0 flex-1"><span className={cn("block text-sm", !n.r && "font-semibold")}>{n.t}</span><span className="block text-sm text-muted-foreground">{n.b}</span><span className="mt-1 block text-xs text-muted-foreground/80">{n.w}</span></span>
                  {!n.r && <span className="mt-2 size-2 rounded-full bg-primary" />}
                </li>
              ))}
            </ul>
          </Card>
        </Section>

        <Section id="dialogs" title="Dialogs" intro="For decisions that need a clear yes or no. Buttons name the outcome, not “OK”.">
          <Dialog>
            <DialogTrigger asChild><Button variant="outline">Delete a product</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Delete “Capiz shell lamp”?</DialogTitle>
                <DialogDescription>It disappears from your store right away. Past orders that include it stay as they are.</DialogDescription></DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Keep product</Button></DialogClose>
                <DialogClose asChild><Button variant="destructive" onClick={() => toast.success("Product deleted", { description: "Capiz shell lamp was removed from your store." })}>Delete product</Button></DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Section>

        <Section id="forms" title="Form fields">
          <Card className="py-0"><CardContent className="grid gap-5 p-6 md:grid-cols-2">
            <div className="space-y-2"><Label htmlFor="k-name">Product name</Label><Input id="k-name" defaultValue="Abaca table runner" /><p className="text-sm text-muted-foreground">Shown on your storefront and receipts.</p></div>
            <div className="space-y-2"><Label htmlFor="k-price">Price</Label><div className="relative"><span className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground">₱</span><Input id="k-price" defaultValue="1,450" className="tnum pl-7" inputMode="decimal" /></div></div>
            <div className="space-y-2"><Label htmlFor="k-sku">SKU</Label><Input id="k-sku" defaultValue="ABC-12" aria-invalid /><p className="text-sm text-destructive">SKU ABC-12 is already used by Capiz shell lamp.</p></div>
            <div className="space-y-2"><Label htmlFor="k-cat">Category</Label>
              <Select defaultValue="home"><SelectTrigger id="k-cat" className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="home">Home &amp; living</SelectItem><SelectItem value="bags">Bags</SelectItem><SelectItem value="lighting">Lighting</SelectItem></SelectContent></Select></div>
            <div className="space-y-2 md:col-span-2"><Label htmlFor="k-desc">Description</Label><Textarea id="k-desc" defaultValue="Hand-woven in Bicol from natural abaca fiber." /></div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-2">
              <RadioGroup defaultValue="published" className="flex gap-6" aria-label="Visibility">
                <div className="flex items-center gap-2"><RadioGroupItem value="published" id="v1" /><Label htmlFor="v1" className="font-normal">Published</Label></div>
                <div className="flex items-center gap-2"><RadioGroupItem value="hidden" id="v2" /><Label htmlFor="v2" className="font-normal">Hidden</Label></div>
              </RadioGroup>
              <div className="flex items-center gap-2"><Checkbox id="k-track" defaultChecked /><Label htmlFor="k-track" className="font-normal">Track stock</Label></div>
              <div className="flex items-center gap-2"><Switch id="k-home" defaultChecked /><Label htmlFor="k-home" className="font-normal">Show on homepage</Label></div>
            </div>
          </CardContent></Card>
        </Section>

        <Section id="progress" title="Progress">
          <Card className="py-0"><CardContent className="space-y-5 p-6">
            <div className="space-y-2"><p className="text-sm text-muted-foreground">Progress (goal, upload)</p><Progress value={64} aria-label="64% uploaded" /></div>
            <div className="flex items-center gap-3"><Spinner className="size-6" /><span className="text-sm text-muted-foreground">Spinner for buttons and small areas</span></div>
          </CardContent></Card>
        </Section>

        <Section id="skeletons" title="Loading skeletons" intro="Same size and shape as the real content, so nothing jumps when data arrives."
          action={<Button variant="outline" onClick={() => setReal(!real)}>{real ? "Show skeletons" : "Show loaded content"}</Button>}>
          <div className="grid gap-4 md:grid-cols-2">
            {real ? <StatCard label="Orders" value="1,046" delta={8.4} period="vs November" trend={[40, 44, 41, 52, 49, 57, 61, 60, 66, 72]} /> : <StatCardSkeleton />}
            <Card><CardHeader><CardTitle>Primitives</CardTitle><CardDescription>shadcn Skeleton</CardDescription></CardHeader>
              <CardContent className="space-y-4"><div className="flex items-center gap-4"><Skeleton className="size-12 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-3 w-3/4" /><Skeleton className="h-2.5 w-1/2" /></div></div><Skeleton className="h-16" /></CardContent></Card>
            <Card className="gap-0 pb-0"><CardHeader className="pb-2"><CardTitle>List</CardTitle><CardDescription>ListSkeleton</CardDescription></CardHeader><ListSkeleton rows={3} inset /></Card>
            <Card><CardHeader><CardTitle>Chart</CardTitle><CardDescription>ChartSkeleton</CardDescription></CardHeader><CardContent><ChartSkeleton /></CardContent></Card>
          </div>
        </Section>

        <Section id="tables" title="Tables" intro="The Orders page is a full data table: TanStack Table in server mode on shadcn Table, with sorting, selection and bulk actions, status tabs, pagination, skeleton rows and empty states.">
          <div className="flex flex-wrap gap-2">
            <Button asChild><Link href="/orders"><Table2 /> Open Orders table</Link></Button>
            <Button asChild variant="outline"><Link href="/orders?demo=empty">Preview with no orders</Link></Button>
            <Button asChild variant="outline"><Link href="/orders?demo=error">Preview a load error</Link></Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 text-sm">
            {[["Phones (under 768px)", "One card per order with number, total, customer, date and both statuses."],
              ["Tablets (768px+)", "Table with order, customer, payment, fulfillment and total. Date sits under the order number."],
              ["Desktops (1280px+)", "Adds date, items and Ship. Channel and email appear at 1536px."]].map(([t, d]) => (
              <Card key={t} className="py-0"><CardContent className="p-4"><p className="font-medium">{t}</p><p className="mt-1 text-muted-foreground">{d}</p></CardContent></Card>
            ))}
          </div>
        </Section>

        <Section id="empty" title="Empty states" intro="shadcn Empty. Say what’s missing and give the next step.">
          <div className="grid gap-4 lg:grid-cols-3">
            {[
              { icon: Boxes, tone: "bg-secondary text-primary", t: "No products yet", d: "Add your first product to start taking orders.", b: <Button><Plus /> Add product</Button> },
              { icon: SearchX, tone: "bg-muted text-muted-foreground", t: "No orders match “bagz”", d: "Check the spelling, or search by order number.", b: <Button variant="outline">Clear search</Button> },
              { icon: WifiOff, tone: "bg-danger-soft text-destructive", t: "Orders didn’t load", d: "The server didn’t respond. Try again.", b: <Button><RefreshCw /> Try again</Button> },
            ].map((e) => (
              <Card key={e.t} className="py-0"><Empty className="py-12"><EmptyHeader>
                <EmptyMedia variant="icon" className={cn("size-12 rounded-xl [&_svg]:size-5", e.tone)}><e.icon /></EmptyMedia>
                <EmptyTitle className="font-serif text-2xl font-normal">{e.t}</EmptyTitle><EmptyDescription>{e.d}</EmptyDescription>
              </EmptyHeader><EmptyContent>{e.b}</EmptyContent></Empty></Card>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm"><span className="mr-2 text-muted-foreground">Whole empty pages:</span>
            {["products", "customers", "reports"].map((p) => <Button key={p} asChild size="sm" variant="outline"><Link href={`/${p}`} className="capitalize">{p}</Link></Button>)}
          </div>
        </Section>

        <Section id="errors" title="Error pages" intro={<>Full-screen pages at <code className="rounded bg-muted px-1 text-[13px]">/error/[code]</code>. Any unknown address shows the 404.</>}>
          <div className="grid gap-3 pb-8 sm:grid-cols-2 xl:grid-cols-4">
            {[["404", "Page not found", "Bad or old link"], ["403", "No access", "Role lacks permission"], ["500", "Server error", "Something broke on the server"], ["503", "Maintenance", "Planned downtime"]].map(([c, n, w]) => (
              <Link key={c} href={`/error/${c}`} className="group rounded-xl border bg-card p-5 transition-colors hover:border-primary">
                <p className="tnum font-serif text-5xl leading-none">{c}</p><p className="mt-2 font-medium">{n}</p><p className="text-sm text-muted-foreground">{w}</p>
                <p className="mt-3 text-sm font-medium text-primary group-hover:underline">Open page</p>
              </Link>
            ))}
          </div>
        </Section>
      </div>
    </div>
  )
}
