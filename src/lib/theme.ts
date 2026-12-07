export type AccentId = "indigo" | "jade" | "olive" | "orchid" | "garnet" | "steel"

export interface Accent {
  id: AccentId
  name: string
  description: string
  /** Swatch colors for previews. The real theme lives in globals.css ([data-accent]). */
  light: string
  dark: string
}

/** Keep in sync with the [data-accent] blocks in globals.css */
export const ACCENTS: Accent[] = [
  { id: "indigo", name: "Indigo", description: "Natural dye blue, the default", light: "oklch(0.48 0.12 268)", dark: "oklch(0.78 0.096 268)" },
  { id: "jade", name: "Jade", description: "Cool green-teal", light: "oklch(0.48 0.08 178)", dark: "oklch(0.78 0.064 178)" },
  { id: "olive", name: "Olive", description: "Earthy leaf green", light: "oklch(0.48 0.08 128)", dark: "oklch(0.78 0.064 128)" },
  { id: "orchid", name: "Orchid", description: "Soft violet-pink", light: "oklch(0.48 0.1 318)", dark: "oklch(0.78 0.08 318)" },
  { id: "garnet", name: "Garnet", description: "Muted red", light: "oklch(0.48 0.11 18)", dark: "oklch(0.78 0.088 18)" },
  { id: "steel", name: "Steel", description: "Neutral blue-grey", light: "oklch(0.48 0.035 245)", dark: "oklch(0.78 0.028 245)" },
]

export const ACCENT_KEY = "hiraya.accent"
