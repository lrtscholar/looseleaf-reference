import * as React from "react"
import { TabBar, TabBarItem } from "@/components/extras/tab-bar"
import { Picture } from "@/components/pencil/picture"
import { Icon } from "@/components/ui/icon"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar"
import { COMMENTS, PAPERS, SOURCES, SUGGESTIONS, TEXTS, type Comment, type Source, type Suggestion } from "./data"
import Papers from "./Papers"
import { useRoute } from "./parts"
import Reader from "./Reader"
import Sources from "./Sources"

export default function App() {
  const { path, params } = useRoute()
  const [comments, setComments] = React.useState<Comment[]>(COMMENTS)
  const [suggestions, setSuggestions] = React.useState<Suggestion[]>(SUGGESTIONS)
  const [sources, setSources] = React.useState<Source[]>(SOURCES)
  const [saved, setSaved] = React.useState<ReadonlySet<string>>(new Set(["quill"]))
  const paper = PAPERS.find((p) => path === `/papers/${p.id}`)
  const [here, setHere] = React.useState("abstract")
  const places = [
    { href: "#/", icon: "file-text", name: "Papers", active: path === "/" || !!paper, count: PAPERS.length },
    { href: "#/sources", icon: "book-open", name: "Sources", active: path === "/sources", count: sources.length },
  ]
  return (
    <SidebarProvider className="ll-desk min-h-dvh overflow-x-clip">
      <Sidebar>
        <SidebarHeader className="px-4 pt-6"><p className="flex items-center gap-2 font-script text-2xl font-bold"><Icon name="asterisk" size={24} />Marginalia</p></SidebarHeader>
        <SidebarContent>
          <SidebarGroup><SidebarGroupContent><SidebarMenu>
            {places.map((p) => <SidebarMenuItem key={p.href}><SidebarMenuButton asChild isActive={p.active}><a href={p.href}><Picture name={p.icon} size={26} coloured={p.active} /><span>{p.name}</span></a></SidebarMenuButton><SidebarMenuBadge>{p.count}</SidebarMenuBadge></SidebarMenuItem>)}
          </SidebarMenu></SidebarGroupContent></SidebarGroup>
          {paper ? (
            <SidebarGroup>
              <SidebarGroupLabel>On this page</SidebarGroupLabel>
              <SidebarGroupContent><ol className="grid gap-0.5 px-2">
                {TEXTS[paper.id].map((s) => <li key={s.id}><button type="button" aria-current={here === s.id ? "location" : undefined} onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" })}
                  className="flex min-h-8 w-full items-center gap-1 text-start text-ink-soft outline-none hover:ll-swipe focus-visible:ll-swipe aria-[current]:font-bold aria-[current]:text-ink"><Icon name="chevron-right" size={16} className={here === s.id ? "" : "invisible"} />{s.title}</button></li>)}
              </ol></SidebarGroupContent>
            </SidebarGroup>
          ) : null}
        </SidebarContent>
        <SidebarFooter className="px-4 pb-5 text-sm text-muted-foreground">Ada Moss, Thursday 17 September</SidebarFooter>
      </Sidebar>
      <SidebarInset className="min-w-0 bg-transparent">
        {paper ? <Reader key={paper.id} paper={paper} side={params.get("side") === "assistant" ? "assistant" : "comments"} comments={comments} setComments={setComments} suggestions={suggestions} setSuggestions={setSuggestions} sources={sources} onHere={setHere} /> : (
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 pb-32 md:px-8 md:pt-8 md:pb-14 [&>*:not([data-slot=app-bar])]:max-md:mx-5">
            {path === "/sources" ? <Sources sources={sources} setSources={setSources} saved={saved} setSaved={setSaved} tag={params.get("tag") ?? ""} query={params.get("q") ?? ""} />
              : <Papers comments={comments} />}
          </div>
        )}
      </SidebarInset>
      <TabBar className="md:hidden">
        {places.map((p) => <TabBarItem key={p.href} href={p.href} active={p.active} icon={<Picture name={p.icon} size={28} coloured={p.active} />}>{p.name}</TabBarItem>)}
      </TabBar>
    </SidebarProvider>
  )
}
