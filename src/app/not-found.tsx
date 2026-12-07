import type { Metadata } from "next"
import { ErrorView } from "@/views/error-view"

export const metadata: Metadata = { title: "Page not found" }

/** Any unknown URL. Exported as 404.html. */
export default function NotFound() {
  return <ErrorView code="404" />
}
