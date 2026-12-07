# Hiraya Admin — Next.js + shadcn/ui

Admin dashboard template with its own visual identity ("hiraya" is Filipino for hope):
Instrument Serif headings and figures, Onest for UI, cool neutrals, and a woven pattern as the signature.
**Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · shadcn/ui (Radix) · TanStack Table · Recharts · Sonner · next-themes**

**Live demo:** https://waynelazam.github.io/hiraya-admin-nextjs/. Sign in with any email and a 6+ character password.

## Deploy to GitHub Pages

This repo ships with `.github/workflows/deploy.yml`. On every push to `main` it installs, builds and publishes the site.

1. Push this repo to GitHub as **`hiraya-admin-nextjs`** (any name works; the workflow reads it).
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main` (or run the workflow from the Actions tab). The site appears at `https://waynelazam.github.io/hiraya-admin-nextjs/`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000 — sign in with any email + 6-char password
npm run build      # static export in /out (output: "export" in next.config.ts)
NEXT_BASE_PATH=/admin npm run build   # same, served from a subfolder
```

## What's inside

```
src/
  app/
    globals.css               Design tokens (shadcn CSS variables), 6 accents, dark mode, .weave pattern
    layout.tsx                Fonts, providers, no-flash accent script
    login/                    Sign-in page
    (admin)/layout.tsx        Auth guard + AppShell for every signed-in page
    (admin)/dashboard|orders|ui-kit|settings|products|customers|reports/
    error/[code]/             404 · 403 · 500 · 503 (generateStaticParams)
    not-found.tsx             Unknown URLs
  views/                      Client page components (dashboard, orders, ui-kit, settings, login, error, empty-page)
  components/
    ui/                       shadcn/ui components (owned source, edit freely)
    app-shell.tsx             Sidebar (inset, collapses to icons) + header
    blocks.tsx                Logo, Status pill, Notice, Initials avatar, StatCard, Sparkline, skeleton layouts
    notifications-panel.tsx   Bell feed (Popover on desktop, bottom Sheet on phones)
    theme-controls.tsx        Theme picker (compact + Settings version with previews)
    providers.tsx             next-themes, accent, mock auth, notifications feed, Toaster
  lib/
    orders-api.ts             Mock paged/sorted/filtered orders endpoint — swap for fetch()
    theme.ts                  Accent list
```

## shadcn/ui components used

Sidebar, Card, Button, Input, Label, Checkbox, RadioGroup, Switch, Select, Textarea, Tabs, ToggleGroup, Table,
DropdownMenu, Popover, Sheet, Dialog, Tooltip, Badge, Alert, Progress, Skeleton, Spinner, Empty, Chart (Recharts), Sonner.
They were copied from the shadcn/ui registry; add more with `npx shadcn@latest add <name>`.

## Themes and dark mode

Six accents (Indigo, Jade, Olive, Orchid, Garnet, Steel) × light / dark / system.
Every color is built in OKLCH from two numbers per theme, `--hue` and `--accent-c` (chroma kept low to cut glare):

```css
[data-accent="jade"] { --hue: 178; --accent-c: 0.08; }
```

Neutrals, primary, ring, chart ramp, sidebar highlight and the weave all derive from those.
`next-themes` toggles `.dark`; the accent is saved in `localStorage` and applied by a tiny script in `<head>` before paint.
**Add a theme:** one CSS line + an entry in `src/lib/theme.ts`.

## Responsive behaviour

| Width | Layout |
|---|---|
| < 768px | Sidebar becomes a slide-out sheet; bell and theme open as bottom sheets; orders become one card per order |
| 768–1023px | Sidebar collapses to an icon rail; orders table shows core columns, date under the order number |
| 1024px+ | Full sidebar |
| 1280px+ | Table adds date, items and Ship; dashboard 3-column grid |
| 1536px+ | Table adds channel and customer email |

## Loading, empty and error states

- **Loading:** shadcn `Skeleton` composed into `StatCardSkeleton`, `ChartSkeleton`, `ListSkeleton` and skeleton table rows.
- **Empty:** shadcn `Empty` — nothing yet, no search matches, empty status tab.
- **Errors:** inline "couldn't load" state with Try again; full pages at `/error/404|403|500|503`.
- Preview the Orders states at `/orders?demo=empty` and `/orders?demo=error`.

## Going to production

Replace the mock `AuthProvider` and `ordersApi` with real calls. If you add API routes, server actions or middleware,
remove `output: "export"` from `next.config.ts` and deploy to a Node host (e.g. Vercel).
