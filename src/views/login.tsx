"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { useAuth } from "@/components/providers"
import { Logo, Notice } from "@/components/blocks"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function LoginView() {
  const { signIn } = useAuth()
  const router = useRouter()
  const [email, setEmail] = React.useState("testemail@email.com.ph")
  const [password, setPassword] = React.useState("")
  const [show, setShow] = React.useState(false)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [submitted, setSubmitted] = React.useState(false)

  const emailBad = submitted && !/^\S+@\S+\.\S+$/.test(email)
  const passBad = submitted && password.length < 6

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    setError(null)
    if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 6) return
    setLoading(true)
    try {
      const u = await signIn(email, password)
      router.push("/dashboard")
      toast.success(`Welcome back, ${u.name.split(" ")[0]}`, { description: "You have 3 new notifications." })
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid min-h-svh bg-background lg:grid-cols-[1fr_1.05fr]">
      {/* Form first: on phones it's the whole screen */}
      <section className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <h1 className="font-serif text-5xl leading-none">Welcome back</h1>
          <p className="mt-3 text-muted-foreground">Sign in with your work email to open the store admin.</p>

          {error && <div className="mt-6"><Notice tone="danger" title="Couldn’t sign you in">{error}</Notice></div>}

          <form onSubmit={submit} noValidate className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
                aria-invalid={emailBad || undefined} className="h-11" />
              {emailBad && <p className="text-sm text-destructive">Enter an email like name@company.com.</p>}
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <a href="#" onClick={(e) => e.preventDefault()} className="text-sm font-medium text-primary hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <Input id="password" type={show ? "text" : "password"} autoComplete="current-password" value={password}
                  onChange={(e) => setPassword(e.target.value)} aria-invalid={passBad || undefined} className="h-11 pr-11" />
                <Button type="button" variant="ghost" size="icon" className="absolute top-1/2 right-1 size-9 -translate-y-1/2"
                  aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)}>
                  {show ? <EyeOff /> : <Eye />}
                </Button>
              </div>
              {passBad
                ? <p className="text-sm text-destructive">Password needs at least 6 characters.</p>
                : <p className="text-sm text-muted-foreground">Demo: any password with 6 or more characters works.</p>}
            </div>
            <div className="flex items-center gap-2.5">
              <Checkbox id="remember" defaultChecked />
              <Label htmlFor="remember" className="font-normal">Keep me signed in on this device</Label>
            </div>
            <Button type="submit" size="lg" className="h-11 w-full" disabled={loading}>
              {loading ? <><Loader2 className="animate-spin" /> Signing in</> : "Sign in"}
            </Button>
          </form>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            New to Hiraya? <a href="#" onClick={(e) => e.preventDefault()} className="font-medium text-primary hover:underline">Request access</a>
          </p>
        </div>
      </section>

      {/* Brand panel: a woven swatch, the template's signature */}
      <section className="relative hidden overflow-hidden bg-loom p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="weave absolute inset-y-0 right-0 w-[58%] opacity-90 [mask-image:linear-gradient(to_left,black_55%,transparent)]" aria-hidden="true" />
        <p className="relative text-sm text-white/60">Hiraya Admin</p>
        <div className="relative max-w-md">
          <p className="font-serif text-6xl leading-[1.02]">Every order, <em>woven</em> into one view.</p>
          <p className="mt-6 max-w-sm text-lg text-white/65">Orders, stock, customers and payouts in a single, calm workspace.</p>
        </div>
      </section>
    </div>
  )
}
