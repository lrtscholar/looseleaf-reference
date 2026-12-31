// A studio website with its own illustrations, an invented control (GlazeTiles) and a booking form that works through to a confirmation.
import { Toaster } from "@/components/ui/sonner"
import { doodles } from "@/lib/ink/art/doodles"
import { icons } from "@/lib/ink/art/icons"
import { stickers } from "@/lib/ink/art/stickers"
import App from "./App"
import { potteryDoodles, potteryIcons, potterySticker } from "./art"

Object.assign(icons, potteryIcons)
Object.assign(doodles, potteryDoodles)
Object.assign(stickers, potterySticker)

export default function Pottery() {
  return <><App /><Toaster position="top-center" /></>
}
