"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Logo } from "@/components/blocks"
import { Button } from "@/components/ui/button"

interface Copy { title: string; message: string; cta?: { label: string; href: string }; retry?: boolean; hint?: string }

const COPY: Record<string, Copy> = {
  "404": { title: "This page doesn’t exist", message: "The link may be old or mistyped. Check the address, or head back to the dashboard.", cta: { label: "Go to dashboard", href: "/dashboard" } },
  "403": { title: "You don’t have access to this page", message: "Your role doesn’t include this section. Ask a store owner to change your permissions.", cta: { label: "Go to dashboard", href: "/dashboard" }, hint: "Signed in as a Store manager" },
  "500": { title: "Something broke on our side", message: "The server hit an error while loading this page. Your data is safe. Try again in a moment.", cta: { label: "Go to dashboard", href: "/dashboard" }, retry: true, hint: "Error ID: 7f3c-21ab" },
  "503": { title: "Down for scheduled maintenance", message: "We’re upgrading the admin and will be back by 3:00 AM. Your storefront stays open and keeps taking orders.", retry: true, hint: "Started 1:00 AM, Philippine time" },
}

/** Full-screen error page for /error/404|403|500|503 and unknown URLs. Edit COPY to change the wording. */
export function ErrorView({ code }: { code: string }) {
  const router = useRouter()
  const e = COPY[code] ?? COPY["404"]
  const shown = COPY[code] ? code : "404"
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="px-6 py-5 sm:px-10"><Link href="/dashboard" aria-label="Hiraya home"><Logo /></Link></header>
      <main className="flex flex-1 items-center px-6 pb-16 sm:px-10">
        <div className="mx-auto grid w-full max-w-5xl items-center gap-10 md:grid-cols-[1fr_1fr]">
          <div className="md:order-last" aria-hidden="true">
            <p className="tnum font-serif text-[clamp(8rem,28vw,16rem)] leading-[0.85] tracking-tight">{shown}</p>
            <div className="weave mt-4 h-4 w-3/4 rounded-full" />
          </div>
          <div>
            <p className="text-sm font-medium text-primary">Error {shown}</p>
            <h1 className="mt-2 font-serif text-5xl leading-[1.05] text-balance">{e.title}</h1>
            <p className="mt-4 max-w-md text-lg text-muted-foreground">{e.message}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {e.cta && <Button asChild size="lg"><Link href={e.cta.href}>{e.cta.label}</Link></Button>}
              {e.retry
                ? <Button size="lg" variant={e.cta ? "outline" : "default"} onClick={() => location.reload()}>Try again</Button>
                : <Button size="lg" variant="outline" onClick={() => router.back()}>Go back</Button>}
            </div>
            {e.hint && <p className="tnum mt-6 text-sm text-muted-foreground">{e.hint}</p>}
          </div>
        </div>
      </main>
    </div>
  )
}
