import type { Metadata, Viewport } from "next"
import { Providers } from "@/components/providers"
import "./globals.css"

export const metadata: Metadata = {
  title: { default: "Hiraya Admin", template: "%s | Hiraya" },
  description: "Admin dashboard template built with Next.js and shadcn/ui.",
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcfcfd" },
    { media: "(prefers-color-scheme: dark)", color: "#16171c" },
  ],
}

/** Applies the saved accent before first paint (next-themes does the same for light/dark). */
const accentScript = `try{var a=localStorage.getItem('hiraya.accent');document.documentElement.dataset.accent=a||'indigo'}catch(e){document.documentElement.dataset.accent='indigo'}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-accent="indigo" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: accentScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
