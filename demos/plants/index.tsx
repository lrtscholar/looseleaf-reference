// A phone app with a list, a detail page with history, an add form in a drawer, and four icons of its own.
import "@/components/extras/art/register"
import { Toaster } from "@/components/ui/sonner"
import { icons } from "@/lib/ink/art/icons"
import { App } from "./app"
import { plantIcons } from "./icons"

Object.assign(icons, plantIcons)

export default function Plants() {
  return <><App /><Toaster position="top-center" /></>
}
