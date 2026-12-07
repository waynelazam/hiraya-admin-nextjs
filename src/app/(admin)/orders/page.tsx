import { Suspense } from "react"
import type { Metadata } from "next"
import { OrdersView } from "@/views/orders"

export const metadata: Metadata = { title: "Orders" }

/** useSearchParams (for ?demo=) needs a Suspense boundary in a static export. */
export default function Page() {
  return (
    <Suspense>
      <OrdersView />
    </Suspense>
  )
}
