"use client"

import { ThemeControls } from "@/components/theme-controls"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function SettingsView() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="font-serif text-5xl leading-none">Settings</h1>
        <p className="mt-2 text-muted-foreground">Changes save automatically on this device.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-2xl font-normal">Appearance</CardTitle>
          <CardDescription>Pick a color and a mode. Every color has a dark version tuned for low glare.</CardDescription>
        </CardHeader>
        <CardContent><ThemeControls layout="full" /></CardContent>
      </Card>
    </div>
  )
}
