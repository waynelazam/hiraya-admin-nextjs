"use client"

import * as React from "react"
import { Area, AreaChart, ResponsiveContainer } from "recharts"
import { AlertTriangle, CheckCircle2, Info, TrendingDown, TrendingUp, X, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"

/* ------------------------------------------------------------------ *
 * Logo — a woven square.
 * ------------------------------------------------------------------ */
export function Logo({ size = 28, withText = true, className }: { size?: number; withText?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true" className="shrink-0">
        <rect width="28" height="28" rx="7" className="fill-primary" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={6 + i * 6} y={6} width={4} height={16} rx="1" className="fill-primary-foreground" opacity={i % 2 ? 0.55 : 1} />
            <rect x={6} y={6 + i * 6} width={16} height={4} rx="1" className="fill-primary-foreground" opacity={i % 2 ? 1 : 0.55} />
          </g>
        ))}
      </svg>
      {withText && <span className="font-serif text-2xl leading-none">Hiraya</span>}
    </span>
  )
}

/* ------------------------------------------------------------------ *
 * Status pill — <Status tone="success">Paid</Status>
 * ------------------------------------------------------------------ */
export type StatusTone = "neutral" | "primary" | "success" | "warning" | "danger"
const STATUS: Record<StatusTone, string> = {
  neutral: "bg-muted text-muted-foreground",
  primary: "bg-secondary text-secondary-foreground",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-destructive",
}
export function Status({ tone = "neutral", children }: { tone?: StatusTone; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-md px-2 text-xs font-medium", STATUS[tone])}>
      <span className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  )
}

/* ------------------------------------------------------------------ *
 * Inline notification (built on the same idea as shadcn Alert, with tones)
 * ------------------------------------------------------------------ */
export type NoticeTone = "info" | "success" | "warning" | "danger"
const NOTICE: Record<NoticeTone, { box: string; icon: React.ElementType }> = {
  info: { box: "bg-secondary text-secondary-foreground border-primary/20", icon: Info },
  success: { box: "bg-success-soft text-foreground border-success/25 [&_svg.tone]:text-success", icon: CheckCircle2 },
  warning: { box: "bg-warning-soft text-foreground border-warning/30 [&_svg.tone]:text-warning", icon: AlertTriangle },
  danger: { box: "bg-danger-soft text-foreground border-destructive/25 [&_svg.tone]:text-destructive", icon: XCircle },
}
export function Notice({ tone = "info", title, children, actions, dismissible }: {
  tone?: NoticeTone; title: string; children?: React.ReactNode; actions?: React.ReactNode; dismissible?: boolean
}) {
  const [open, setOpen] = React.useState(true)
  if (!open) return null
  const { box, icon: Icon } = NOTICE[tone]
  return (
    <div role={tone === "danger" ? "alert" : "status"} className={cn("flex gap-3 rounded-lg border p-4", box)}>
      <Icon className="tone mt-0.5 size-5 shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">{title}</p>
        {children && <div className="mt-0.5 text-sm opacity-85">{children}</div>}
        {actions && <div className="mt-3 flex flex-wrap gap-2">{actions}</div>}
      </div>
      {dismissible && (
        <Button variant="ghost" size="icon" className="-m-1.5 size-8" aria-label="Dismiss" onClick={() => setOpen(false)}>
          <X />
        </Button>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Avatar — initials on a soft tint that works in light and dark
 * ------------------------------------------------------------------ */
const HUES = [268, 75, 160, 330, 210, 30]
export function Initials({ name, size = "md", className }: { name: string; size?: "sm" | "md" | "lg"; className?: string }) {
  const hue = HUES[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % HUES.length]
  const initials = name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase()
  return (
    <span
      style={{ "--h": hue } as React.CSSProperties}
      className={cn(
        "inline-grid shrink-0 place-items-center rounded-full font-semibold text-foreground",
        "bg-[oklch(0.93_0.035_var(--h))] dark:bg-[oklch(0.34_0.04_var(--h))]",
        { sm: "size-8 text-xs", md: "size-10 text-sm", lg: "size-14 text-base" }[size],
        className,
      )}
    >
      {initials}
    </span>
  )
}

/* ------------------------------------------------------------------ *
 * Sparkline + KPI card
 * ------------------------------------------------------------------ */
export function Sparkline({ data, good = true, className }: { data: number[]; good?: boolean; className?: string }) {
  const id = React.useId()
  const color = good ? "var(--success)" : "var(--destructive)"
  return (
    <div className={cn("h-10 w-24", className)} aria-hidden="true">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data.map((v, i) => ({ i, v }))} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.25} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area type="monotone" dataKey="v" stroke={color} strokeWidth={2} fill={`url(#${id})`} isAnimationActive={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function StatCard({ label, value, delta, period = "vs last period", trend, invert }: {
  label: string; value: string; delta?: number; period?: string; trend?: number[]; invert?: boolean
}) {
  const up = (delta ?? 0) >= 0
  const good = up !== !!invert
  return (
    <Card className="gap-0 py-0">
      <CardContent className="p-5">
        <p className="text-sm text-muted-foreground">{label}</p>
        <div className="mt-1 flex items-end justify-between gap-3">
          <p className="tnum font-serif text-[2.6rem] leading-none whitespace-nowrap">{value}</p>
          {trend && <Sparkline data={trend} good={good} className="mb-1 min-w-12 shrink" />}
        </div>
        {delta !== undefined && (
          <p className="mt-3 flex items-center gap-1.5 text-xs">
            <span className={cn("tnum inline-flex items-center gap-1 font-semibold", good ? "text-success" : "text-destructive")}>
              {up ? <TrendingUp className="size-3.5" /> : <TrendingDown className="size-3.5" />}
              {up ? "+" : ""}{delta}%
            </span>
            <span className="text-muted-foreground">{period}</span>
          </p>
        )}
      </CardContent>
    </Card>
  )
}

/* ------------------------------------------------------------------ *
 * Skeletons composed from shadcn <Skeleton>, same footprint as the real thing
 * ------------------------------------------------------------------ */
export function StatCardSkeleton() {
  return (
    <Card className="gap-0 py-0" aria-hidden="true">
      <CardContent className="space-y-3 p-5">
        <Skeleton className="h-3.5 w-2/5" />
        <div className="flex items-end justify-between gap-3"><Skeleton className="h-10 w-1/2" /><Skeleton className="h-10 w-24" /></div>
        <Skeleton className="h-3 w-1/3" />
      </CardContent>
    </Card>
  )
}

export function ChartSkeleton({ bars = [42, 38, 50, 48, 54, 60, 57, 64, 68, 74, 86, 96] }: { bars?: number[] }) {
  return (
    <div aria-hidden="true">
      <div className="flex h-60 items-end gap-[3%] border-b pl-10">
        {bars.map((h, i) => <Skeleton key={i} className="flex-1 rounded-b-none" style={{ height: `${h}%` }} />)}
      </div>
      <div className="mt-2 flex gap-[3%] pl-10">{bars.map((_, i) => <Skeleton key={i} className="h-2 flex-1" />)}</div>
    </div>
  )
}

export function ListSkeleton({ rows = 4, inset }: { rows?: number; inset?: boolean }) {
  return (
    <ul aria-hidden="true" className="divide-y">
      {Array.from({ length: rows }, (_, r) => (
        <li key={r} className={cn("flex items-center gap-3 py-3.5", inset && "px-5")}>
          <Skeleton className="size-9 rounded-full" />
          <div className="flex-1 space-y-2"><Skeleton className={cn("h-3", r % 2 ? "w-1/2" : "w-3/5")} /><Skeleton className={cn("h-2.5", r % 2 ? "w-1/3" : "w-2/5")} /></div>
          <Skeleton className="h-6 w-16" />
        </li>
      ))}
    </ul>
  )
}
