"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

/** Static export has no server redirects, so the root page forwards in the browser. */
export function RedirectHome() {
  const router = useRouter()
  useEffect(() => { router.replace("/dashboard") }, [router])
  return null
}
