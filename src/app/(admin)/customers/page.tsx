import type { Metadata } from "next"
import { EmptyPage } from "@/views/empty-page"

export const metadata: Metadata = { title: "Customers" }

export default function Page() {
  return <EmptyPage section="customers" />
}
