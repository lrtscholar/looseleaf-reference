// A small bakery's back office: overview, orders table (filter, sort, select), one order with a status that changes, stock.
// Every state is here: open with ?state=loading, ?state=error or ?state=empty after the page, as in #/orders?state=error.
import { Toaster } from "@/components/ui/sonner"
import { useIsMobile } from "@/hooks/use-mobile"
import { icons } from "@/lib/ink/art/icons"
import App from "./App"
import { bakeryIcons } from "./icons"

Object.assign(icons, bakeryIcons)

/** At the top on a phone, clear of the tab bar; in the corner on a desktop, clear of the title. */
export default function Bakery() {
  const phone = useIsMobile()
  return <><App /><Toaster position={phone ? "top-center" : "bottom-right"} /></>
}
