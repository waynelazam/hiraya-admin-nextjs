"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  Bell, BarChart3, Boxes, ChevronsUpDown, Home, Layers, LogOut, Palette, Search, Settings, ShoppingBag, Users,
} from "lucide-react"
import { toast } from "sonner"
import { useIsMobile } from "@/hooks/use-mobile"
import { useAuth, useFeed } from "@/components/providers"
import { Initials, Logo } from "@/components/blocks"
import { NotificationsPanel } from "@/components/notifications-panel"
import { ThemeControls } from "@/components/theme-controls"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset,
  SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarRail, SidebarTrigger, useSidebar,
} from "@/components/ui/sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

const MAIN = [
  { label: "Dashboard", href: "/dashboard", icon: Home },
  { label: "Orders", href: "/orders", icon: ShoppingBag, count: 6 },
  { label: "Products", href: "/products", icon: Boxes },
  { label: "Customers", href: "/customers", icon: Users },
  { label: "Reports", href: "/reports", icon: BarChart3 },
]
const SYSTEM = [
  { label: "UI kit", href: "/ui-kit", icon: Layers },
  { label: "Settings", href: "/settings", icon: Settings },
]
const TITLES: Record<string, string> = Object.fromEntries([...MAIN, ...SYSTEM].map((i) => [i.href, i.label]))

/** Sidebar (inset variant, collapses to icons) + header. Wraps every signed-in page. */
export function AppShell({ children }: { children: React.ReactNode }) {
  // Full sidebar on large screens; icon rail on tablets (768–1023px) so tables keep their room
  const [open, setOpen] = React.useState(true)
  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)")
    const sync = () => setOpen(mq.matches)
    sync()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])
  return (
    <SidebarProvider open={open} onOpenChange={setOpen}>
      <AppSidebar />
      <SidebarInset className="min-w-0">
        <Header />
        <div className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}

function AppSidebar() {
  const pathname = usePathname()
  const { user, signOut } = useAuth()
  const router = useRouter()
  const { isMobile, setOpenMobile } = useSidebar()
  const active = (href: string) => pathname === href || pathname === href + "/"

  const nav = (items: typeof MAIN) => (
    <SidebarMenu>
      {items.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton asChild isActive={active(item.href)} tooltip={item.label}>
            <Link href={item.href} onClick={() => isMobile && setOpenMobile(false)}>
              <item.icon /> <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
          {"count" in item && item.count ? <SidebarMenuBadge className="tnum bg-primary/12 text-primary">{item.count}</SidebarMenuBadge> : null}
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  )

  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader>
        <Link href="/dashboard" className="flex h-10 items-center px-1.5 group-data-[collapsible=icon]:px-0">
          <Logo className="group-data-[collapsible=icon]:[&>span:last-child]:hidden" />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup><SidebarGroupLabel>Store</SidebarGroupLabel><SidebarGroupContent>{nav(MAIN)}</SidebarGroupContent></SidebarGroup>
        <SidebarGroup><SidebarGroupLabel>System</SidebarGroupLabel><SidebarGroupContent>{nav(SYSTEM)}</SidebarGroupContent></SidebarGroup>
        <SidebarGroup className="mt-auto group-data-[collapsible=icon]:hidden">
          <div className="overflow-hidden rounded-lg border bg-background">
            <div className="weave h-12" aria-hidden="true" />
            <div className="p-3">
              <p className="text-sm font-semibold">Holiday sale starts Dec 12</p>
              <p className="mt-1 text-xs text-muted-foreground">Set discounts before Dec 10 so they go live on time.</p>
              <Button asChild size="sm" variant="outline" className="mt-3 w-full"><Link href="/products">Set up discounts</Link></Button>
            </div>
          </div>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent">
                  <Initials name={user?.name ?? "Guest"} size="sm" />
                  <span className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">{user?.name}</span>
                    <span className="truncate text-xs text-muted-foreground">{user?.role}</span>
                  </span>
                  <ChevronsUpDown className="ml-auto size-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side={isMobile ? "bottom" : "right"} align="end" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <p className="font-medium">{user?.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link href="/settings"><Settings /> Settings</Link></DropdownMenuItem>
                <DropdownMenuItem variant="destructive" onSelect={() => { signOut(); router.push("/login"); toast("Signed out", { description: "See you next time." }) }}>
                  <LogOut /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

function Header() {
  const pathname = usePathname()
  const isMobile = useIsMobile()
  const { unread } = useFeed()
  const [bellOpen, setBellOpen] = React.useState(false)
  const [themeOpen, setThemeOpen] = React.useState(false)
  const title = TITLES[pathname.replace(/\/$/, "")] ?? ""

  const bellButton = (onClick?: () => void) => (
    <Button variant="ghost" size="icon" className="relative" aria-label={`Notifications, ${unread} unread`} onClick={onClick}>
      <Bell />
      {unread > 0 && (
        <span className="absolute top-1 right-1 grid h-4 min-w-4 place-items-center rounded-full bg-destructive px-1 text-[10px] font-bold text-white ring-2 ring-background tnum">{unread}</span>
      )}
    </Button>
  )
  const themeButton = (onClick?: () => void) => (
    <Button variant="ghost" size="icon" aria-label="Theme and appearance" onClick={onClick}><Palette /></Button>
  )

  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 rounded-t-xl border-b bg-background/95 px-3 backdrop-blur-sm sm:px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mx-1 data-[orientation=vertical]:h-5" />
      <p className="truncate text-sm font-medium">{title}</p>

      <button type="button" className="ml-auto hidden h-9 w-64 items-center gap-2 rounded-md border bg-muted/40 px-3 text-sm text-muted-foreground hover:bg-muted md:flex"
        onClick={() => toast("Search isn’t wired up yet", { description: "Connect it to your search API." })}>
        <Search className="size-4" /> Search orders, products…
        <kbd className="ml-auto rounded border bg-background px-1.5 text-[11px] font-medium">⌘K</kbd>
      </button>

      <div className="ml-auto flex items-center gap-1 md:ml-2">
        {isMobile ? (
          <>
            {themeButton(() => setThemeOpen(true))}
            <Sheet open={themeOpen} onOpenChange={setThemeOpen}>
              <SheetContent side="bottom" className="rounded-t-2xl px-5 pb-6">
                <SheetHeader className="px-0"><SheetTitle>Theme</SheetTitle></SheetHeader>
                <ThemeControls />
              </SheetContent>
            </Sheet>
            {bellButton(() => setBellOpen(true))}
            <Sheet open={bellOpen} onOpenChange={setBellOpen}>
              <SheetContent side="bottom" className="max-h-[85svh] gap-0 rounded-t-2xl p-0 [&>button]:top-3.5">
                <SheetHeader className="sr-only"><SheetTitle>Notifications</SheetTitle></SheetHeader>
                <NotificationsPanel inSheet onNavigate={() => setBellOpen(false)} />
              </SheetContent>
            </Sheet>
          </>
        ) : (
          <>
            <Popover>
              <Tooltip><TooltipTrigger asChild><PopoverTrigger asChild>{themeButton()}</PopoverTrigger></TooltipTrigger><TooltipContent>Theme</TooltipContent></Tooltip>
              <PopoverContent align="end" className="w-80"><ThemeControls />
                <Button asChild variant="link" className="mt-2 w-full"><Link href="/settings">More appearance settings</Link></Button>
              </PopoverContent>
            </Popover>
            <Popover open={bellOpen} onOpenChange={setBellOpen}>
              <Tooltip><TooltipTrigger asChild><PopoverTrigger asChild>{bellButton()}</PopoverTrigger></TooltipTrigger><TooltipContent>Notifications</TooltipContent></Tooltip>
              <PopoverContent align="end" className="max-h-[min(560px,80svh)] w-96 overflow-hidden p-0">
                <NotificationsPanel onNavigate={() => setBellOpen(false)} />
              </PopoverContent>
            </Popover>
          </>
        )}
      </div>
    </header>
  )
}
