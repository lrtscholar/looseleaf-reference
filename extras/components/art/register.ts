/**
 * Adds your own drawings to the sets, so `<Icon name="flame" />` works everywhere an icon name is accepted.
 * Import once, before the first render:  import "@/components/extras/art/register"
 */
import { doodles } from '@/lib/ink/art/doodles'
import { icons } from '@/lib/ink/art/icons'
import { stickers } from '@/lib/ink/art/stickers'
import { extraDoodles, extraStickers } from './doodles'
import { appIcons } from './app-icons'
import { extraIcons } from './icons'

Object.assign(icons, extraIcons, appIcons)
Object.assign(doodles, extraDoodles)
Object.assign(stickers, extraStickers)
