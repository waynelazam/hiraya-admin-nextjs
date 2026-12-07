"use client"

import Link from "next/link"
import { CheckCheck, PackageCheck, ShoppingBag, TriangleAlert, UserPlus, Wallet } from "lucide-react"
import { cn } from "@/lib/utils"
import { type NoticeKind, useFeed } from "@/components/providers"
import { Button } from "@/components/ui/button"

const ICON: Record<NoticeKind, React.ElementType> = { order: ShoppingBag, stock: TriangleAlert, customer: UserPlus, payout: Wallet }

/** Notification feed. Rendered inside a Popover on desktop and a bottom Sheet on phones. */
export function NotificationsPanel({ onNavigate, inSheet }: { onNavigate?: () => void; inSheet?: boolean }) {
  const { items, unread, markRead, markAllRead } = useFeed()
  return (
    <div className="flex max-h-[inherit] flex-col">
      <div className={cn("flex items-center justify-between gap-3 border-b px-4 py-3", inSheet && "pr-12")}>
        <p className="font-semibold">
          Notifications {unread > 0 && <span className="ml-1 text-sm font-normal text-muted-foreground tnum">{unread} new</span>}
        </p>
        <Button variant="ghost" size="sm" disabled={!unread} onClick={markAllRead}><CheckCheck /> Mark all as read</Button>
      </div>
      <ul className="min-h-0 flex-1 divide-y overflow-y-auto overscroll-contain">
        {items.map((n) => {
          const Icon = ICON[n.kind]
          return (
            <li key={n.id}>
              <button type="button" onClick={() => markRead(n.id)} className="flex w-full gap-3 px-4 py-3 text-left hover:bg-accent/60">
                <span className={cn("mt-0.5 grid size-9 shrink-0 place-items-center rounded-full",
                  n.read ? "bg-muted text-muted-foreground" : "bg-secondary text-primary")}>
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cn("block text-sm", !n.read && "font-semibold")}>{n.title}</span>
                  <span className="block text-sm text-muted-foreground">{n.body}</span>
                  <span className="mt-1 block text-xs text-muted-foreground/80">{n.time}</span>
                </span>
                {!n.read && <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" aria-label="Unread" />}
              </button>
            </li>
          )
        })}
      </ul>
      <Link href="/ui-kit/#notifications" onClick={onNavigate}
        className="flex items-center justify-center gap-2 border-t px-4 py-3 text-sm font-medium text-primary hover:bg-accent/60">
        <PackageCheck className="size-4" /> See all notifications
      </Link>
    </div>
  )
}
