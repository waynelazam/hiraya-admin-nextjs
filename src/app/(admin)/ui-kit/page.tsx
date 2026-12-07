import type { Metadata } from "next"
import { UiKitView } from "@/views/ui-kit"

export const metadata: Metadata = { title: "UI kit" }

export default function Page() {
  return <UiKitView />
}
