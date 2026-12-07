"use client"

import * as React from "react"
import { Check, Monitor, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"
import { ACCENTS, type Accent } from "@/lib/theme"
import { useAccent } from "@/components/providers"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const MODES = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
] as const

/** Theme picker. "compact" for the header popover / phone sheet, "full" for Settings with previews. */
export function ThemeControls({ layout = "compact" }: { layout?: "compact" | "full" }) {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const { accent, setAccent } = useAccent()
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])
  const dark = mounted && resolvedTheme === "dark"
  const swatch = (a: Accent) => (dark ? a.dark : a.light)

  return (
    <div className="space-y-5">
      <div>
        <p id="mode-label" className="mb-2 text-sm font-medium">Appearance</p>
        <ToggleGroup
          type="single" variant="outline" aria-labelledby="mode-label"
          value={mounted ? theme : undefined} onValueChange={(v) => v && setTheme(v)}
          className={cn("w-full", layout === "full" && "max-w-md")}
        >
          {MODES.map((m) => (
            <ToggleGroupItem key={m.id} value={m.id} className="flex-1 gap-1.5">
              <m.icon className="size-4" /> {m.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        {mounted && theme === "system" && (
          <p className="mt-2 text-xs text-muted-foreground">Following your device: {resolvedTheme} right now.</p>
        )}
      </div>

      <div>
        <p id="accent-label" className="mb-2 text-sm font-medium">Theme color</p>
        {layout === "compact" ? (
          <div role="radiogroup" aria-labelledby="accent-label" className="grid grid-cols-3 gap-1.5">
            {ACCENTS.map((a) => (
              <button
                key={a.id} type="button" role="radio" aria-checked={accent === a.id} onClick={() => setAccent(a.id)}
                className={cn(
                  "flex flex-col items-center gap-1.5 rounded-md py-2.5 text-xs transition-colors hover:bg-accent",
                  accent === a.id ? "bg-accent font-medium text-foreground" : "text-muted-foreground",
                )}
              >
                <span className="grid size-8 place-items-center rounded-full ring-offset-2 ring-offset-popover"
                  style={{ background: swatch(a) }}>
                  {accent === a.id && <Check className="size-4 text-primary-foreground" strokeWidth={2.5} />}
                </span>
                {a.name}
              </button>
            ))}
          </div>
        ) : (
          <div role="radiogroup" aria-labelledby="accent-label" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {ACCENTS.map((a) => (
              <button
                key={a.id} type="button" role="radio" aria-checked={accent === a.id} onClick={() => setAccent(a.id)}
                className={cn(
                  "overflow-hidden rounded-xl border-2 bg-card text-left transition-colors",
                  accent === a.id ? "border-primary" : "hover:border-muted-foreground/40",
                )}
              >
                <div className="grid grid-cols-2" aria-hidden="true">
                  {[false, true].map((d) => <Preview key={String(d)} accent={a} dark={d} />)}
                </div>
                <div className="flex items-center gap-3 border-t px-4 py-3">
                  <span className="size-4 shrink-0 rounded-full" style={{ background: swatch(a) }} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">{a.name}</span>
                    <span className="block text-xs text-muted-foreground">{a.description}</span>
                  </span>
                  {accent === a.id && <Check className="size-4 text-primary" />}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/** Miniature of the app in one accent, light or dark, for the Settings cards. */
function Preview({ accent, dark }: { accent: Accent; dark: boolean }) {
  const c = dark ? accent.dark : accent.light
  return (
    <div className="flex h-24 gap-1.5 p-2.5" style={{ background: dark ? "oklch(0.15 0.008 260)" : "oklch(0.965 0.008 260)" }}>
      <div className="w-4 rounded-sm pt-1.5" style={{ background: dark ? "oklch(0.2 0.01 260)" : "oklch(0.92 0.01 260)" }}>
        <div className="mx-auto h-1 w-2 rounded-full" style={{ background: c }} />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 rounded-sm p-2" style={{ background: dark ? "oklch(0.205 0.01 260)" : "#fff" }}>
        <div className="h-1.5 w-3/4 rounded-full" style={{ background: dark ? "oklch(0.32 0.01 260)" : "oklch(0.9 0.006 260)" }} />
        <div className="h-1.5 w-1/2 rounded-full" style={{ background: dark ? "oklch(0.32 0.01 260)" : "oklch(0.9 0.006 260)" }} />
        <div className="mt-auto flex items-end gap-1">
          {[40, 65, 50, 85].map((h, i) => <div key={i} className="w-2 rounded-t-[2px]" style={{ height: `${h / 4}px`, background: c }} />)}
          <div className="ml-auto h-3 w-7 rounded-[3px]" style={{ background: c }} />
        </div>
      </div>
    </div>
  )
}
