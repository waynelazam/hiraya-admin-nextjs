import type { Metadata } from "next"
import { EmptyPage } from "@/views/empty-page"

export const metadata: Metadata = { title: "Reports" }

export default function Page() {
  return <EmptyPage section="reports" />
}
