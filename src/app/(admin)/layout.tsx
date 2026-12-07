"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { AppShell } from "@/components/app-shell"
import { useAuth } from "@/components/providers"

/** Every page in (admin) needs a signed-in user. Replace with middleware once you have a real backend. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, ready } = useAuth()
  const router = useRouter()
  useEffect(() => { if (ready && !user) router.replace("/login") }, [ready, user, router])
  if (!ready || !user) return null
  return <AppShell>{children}</AppShell>
}
