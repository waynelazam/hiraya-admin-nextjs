"use client"

import * as React from "react"
import { ThemeProvider as NextThemes } from "next-themes"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ACCENT_KEY, ACCENTS, type AccentId } from "@/lib/theme"

/* ------------------------------------------------------------------ *
 * Accent theme (dark/light handled by next-themes)
 * ------------------------------------------------------------------ */
interface AccentCtx { accent: AccentId; setAccent: (a: AccentId) => void }
const AccentContext = React.createContext<AccentCtx | null>(null)

function AccentProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccentState] = React.useState<AccentId>("indigo")

  React.useEffect(() => {
    // The inline script in layout.tsx already applied it before paint; sync React state
    const a = document.documentElement.dataset.accent as AccentId | undefined
    if (a && ACCENTS.some((x) => x.id === a)) setAccentState(a)
  }, [])

  const setAccent = React.useCallback((a: AccentId) => {
    const root = document.documentElement
    root.classList.add("theme-transition")
    root.dataset.accent = a
    setTimeout(() => root.classList.remove("theme-transition"), 250)
    try { localStorage.setItem(ACCENT_KEY, a) } catch {}
    setAccentState(a)
  }, [])

  return <AccentContext.Provider value={{ accent, setAccent }}>{children}</AccentContext.Provider>
}

export function useAccent() {
  const ctx = React.useContext(AccentContext)
  if (!ctx) throw new Error("useAccent must be used inside <Providers>")
  return ctx
}

/* ------------------------------------------------------------------ *
 * Auth (mock). Replace signIn with a call to your API.
 * ------------------------------------------------------------------ */
export interface User { name: string; email: string; role: string }
interface AuthCtx { user: User | null; ready: boolean; signIn: (email: string, password: string) => Promise<User>; signOut: () => void }
const AuthContext = React.createContext<AuthCtx | null>(null)
const SESSION_KEY = "hiraya.session"

function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null)
  const [ready, setReady] = React.useState(false)

  React.useEffect(() => {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY)
      if (raw) setUser(JSON.parse(raw))
    } catch {}
    setReady(true)
  }, [])

  const signIn = React.useCallback(async (email: string, password: string) => {
    await new Promise((r) => setTimeout(r, 700))
    if (password.length < 6) throw new Error("That email and password don’t match. Check them and try again.")
    const u = { name: "Andrea Reyes", email, role: "Store manager" }
    setUser(u)
    try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(u)) } catch {}
    return u
  }, [])

  const signOut = React.useCallback(() => {
    setUser(null)
    try { sessionStorage.removeItem(SESSION_KEY) } catch {}
  }, [])

  return <AuthContext.Provider value={{ user, ready, signIn, signOut }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = React.useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used inside <Providers>")
  return ctx
}

/* ------------------------------------------------------------------ *
 * Notifications feed (bell). Swap the seed data for your API.
 * ------------------------------------------------------------------ */
export type NoticeKind = "order" | "stock" | "customer" | "payout"
export interface Notice { id: number; kind: NoticeKind; title: string; body: string; time: string; read: boolean }
interface FeedCtx { items: Notice[]; unread: number; markRead: (id: number) => void; markAllRead: () => void }
const FeedContext = React.createContext<FeedCtx | null>(null)

function FeedProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<Notice[]>([
    { id: 1, kind: "order", title: "New order #1048", body: "Miguel Santos ordered 3 items for ₱4,250", time: "2 min ago", read: false },
    { id: 2, kind: "stock", title: "Low stock", body: "Rattan tote bag has 4 units left", time: "38 min ago", read: false },
    { id: 3, kind: "customer", title: "New customer", body: "Bea Lim created an account", time: "1 h ago", read: false },
    { id: 4, kind: "payout", title: "Payout sent", body: "₱182,400 was sent to your bank", time: "Yesterday", read: true },
  ])
  const value = React.useMemo<FeedCtx>(() => ({
    items,
    unread: items.filter((n) => !n.read).length,
    markRead: (id) => setItems((l) => l.map((n) => (n.id === id ? { ...n, read: true } : n))),
    markAllRead: () => setItems((l) => l.map((n) => ({ ...n, read: true }))),
  }), [items])
  return <FeedContext.Provider value={value}>{children}</FeedContext.Provider>
}

export function useFeed() {
  const ctx = React.useContext(FeedContext)
  if (!ctx) throw new Error("useFeed must be used inside <Providers>")
  return ctx
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemes attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange storageKey="hiraya.mode">
      <AccentProvider>
        <AuthProvider>
          <FeedProvider>
            <TooltipProvider delayDuration={300}>
              {children}
              <Toaster position="bottom-right" closeButton />
            </TooltipProvider>
          </FeedProvider>
        </AuthProvider>
      </AccentProvider>
    </NextThemes>
  )
}
