// Does the Blend look read inside small controls? Felt icon, blend picture, line picture in each
import { Button } from "@/components/ui/button"
import { Icon } from "@/components/ui/icon"
import { Input } from "@/components/ui/input"
import { Picture, PictureStyle } from "@/components/pencil/picture"


const N = [["search", "search"], ["calendar", "calendar"], ["house", "home"], ["trash", "trash"], ["bell", "bell"], ["settings", "settings"], ["camera", "camera"], ["pencil", "pencil"]]
export default function BlendSmall() {
  const row = (s: number, f: (a: string, b: string) => React.ReactNode, t: string) => <div className="flex items-center gap-3"><b className="w-28 text-sm">{t} {s}</b>{N.map(([a, b]) => <span key={a}>{f(a, b)}</span>)}</div>
  return <PictureStyle fixed="blend"><div className="grid gap-4 bg-paper p-6">
    {[16, 18, 20, 24, 28].map((s) => <div key={s} className="grid gap-2">{row(s, (a) => <Icon name={a} size={s} />, "felt")}{row(s, (_, b) => <Picture name={b} size={s} />, "blend")}</div>)}
    <div className="flex gap-3">{["default", "secondary", "outline", "ghost"].map((v) => <div key={v} className="grid gap-2"><Button variant={v as "ghost"}><Icon name="calendar" />Book it</Button><Button variant={v as "ghost"}><Picture name="calendar" size={20} />Book it</Button><Button variant={v as "ghost"}><Picture name="calendar" size={24} />Book it</Button></div>)}</div>
    <Input placeholder="x" />
  </div></PictureStyle>
}
