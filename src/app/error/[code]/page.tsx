import type { Metadata } from "next"
import { ErrorView } from "@/views/error-view"

/** Static export needs every code listed up front. */
export function generateStaticParams() {
  return ["404", "403", "500", "503"].map((code) => ({ code }))
}

export const metadata: Metadata = { title: "Error" }

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  return <ErrorView code={code} />
}
