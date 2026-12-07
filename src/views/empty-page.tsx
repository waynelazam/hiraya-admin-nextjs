"use client"

import Link from "next/link"
import { BarChart3, Boxes, Users } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

const PAGES = {
  products: { title: "Products", icon: Boxes, empty: "No products yet", message: "Add your first product with a photo, price and stock count. It goes live on your store right away.", cta: "Add product", secondary: "Import from CSV" },
  customers: { title: "Customers", icon: Users, empty: "No customers yet", message: "People appear here after their first order or when they create an account on your store.", cta: "Add customer", secondary: "Import contacts" },
  reports: { title: "Reports", icon: BarChart3, empty: "Not enough data for reports", message: "Reports start after 7 days of sales. Come back on Dec 9 for your first weekly summary.", cta: "See dashboard", href: "/dashboard" },
} as const

/** Whole-page empty state for sections you haven't built yet (shadcn <Empty>). */
export function EmptyPage({ section }: { section: keyof typeof PAGES }) {
  const p = PAGES[section]
  const act = (label: string) => toast(`${label} isn’t wired up yet`, { description: "Connect this button to your form or API." })
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <h1 className="font-serif text-5xl leading-none">{p.title}</h1>
      <Card className="py-0">
        <Empty className="py-20">
          <EmptyHeader>
            <EmptyMedia variant="icon" className="size-14 rounded-xl bg-secondary text-primary [&_svg]:size-6"><p.icon /></EmptyMedia>
            <EmptyTitle className="font-serif text-3xl font-normal">{p.empty}</EmptyTitle>
            <EmptyDescription>{p.message}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent className="flex-row justify-center">
            {"href" in p
              ? <Button asChild><Link href={p.href}>{p.cta}</Link></Button>
              : <Button onClick={() => act(p.cta)}>{p.cta}</Button>}
            {"secondary" in p && <Button variant="outline" onClick={() => act(p.secondary)}>{p.secondary}</Button>}
          </EmptyContent>
        </Empty>
      </Card>
    </div>
  )
}
