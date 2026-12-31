import { Doodle } from "@/components/ui/doodle"
import { Icon } from "@/components/ui/icon"
import { LOOKS, type Look } from "./data"

/** The cactus is an icon of ours; the others are doodles. Both are drawn with the same pens. */
export function PlantPic({ look, size }: { look: Look; size: number }) {
  return look === "cactus" ? <Icon name="cactus" tone="doodle" size={size} /> : <Doodle name={LOOKS[look].art} size={size} className="size-auto" />
}
