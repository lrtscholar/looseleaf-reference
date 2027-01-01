import * as React from "react"
import { TabBar, TabBarItem } from "@/components/extras/tab-bar"
import { Picture } from "@/components/pencil/picture"
import { Icon } from "@/components/ui/icon"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar"
import { isLow, ORDERS, STOCK, type Order } from "./data"
import { useRoute } from "./hooks"
import OrderPage from "./OrderPage"
import Orders from "./Orders"
import Overview from "./Overview"
import Stock from "./Stock"

export default function App() {
  const { path, params } = useRoute()
  const [orders, setOrders] = React.useState<Order[]>(ORDERS)
  const [stock, setStock] = React.useState(STOCK)
  const want = params.get("state")
  const no = Number(path.match(/^\/orders\/(\d+)/)?.[1])
  const open = orders.filter((o) => !["Collected", "Cancelled"].includes(o.status)).length
  const low = stock.filter((s) => isLow(s) && !s.ordered).length
  const places = [
    { href: "#/", icon: "layout-dashboard", name: "Overview", active: path === "/", count: 0, say: "" },
    { href: "#/orders", icon: "receipt", name: "Orders", active: path.startsWith("/orders"), count: open, say: "open" },
    { href: "#/stock", icon: "sack", name: "Stock", active: path === "/stock", count: low, say: "running low" },
  ]
  return (
    <SidebarProvider className="ll-desk min-h-dvh overflow-x-clip">
      <Sidebar>
        <SidebarHeader className="px-4 pt-6"><p className="flex items-center gap-2 font-script text-2xl font-bold"><Icon name="loaf" size={30} tone="doodle" />Crumb & Co</p></SidebarHeader>
        <SidebarContent><SidebarGroup><SidebarGroupContent><SidebarMenu>
          {places.map((p) => (
            <SidebarMenuItem key={p.href}>
              <SidebarMenuButton asChild isActive={p.active}><a href={p.href}><Picture name={p.icon} size={26} coloured={p.active} /><span>{p.name}</span></a></SidebarMenuButton>
              {p.count ? <SidebarMenuBadge><span className="sr-only">{p.say}: </span>{p.count}</SidebarMenuBadge> : null}
            </SidebarMenuItem>
          ))}
        </SidebarMenu></SidebarGroupContent></SidebarGroup></SidebarContent>
        <SidebarFooter className="px-4 pb-5 text-sm text-muted-foreground">Open since 07:00. Shut at 17:30.</SidebarFooter>
      </Sidebar>
      <SidebarInset className="min-w-0 bg-transparent">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 pb-32 md:px-8 md:pt-8 md:pb-14 [&>*:not([data-slot=app-bar])]:max-md:mx-5">
          {path === "/" ? <Overview key={want} orders={orders} stock={stock} want={want} />
            : no ? <OrderPage key={no} order={orders.find((o) => o.no === no)} want={want} onChange={(o) => setOrders((x) => x.map((y) => (y.no === o.no ? o : y)))} />
            : path === "/stock" ? <Stock key={want} stock={stock} setStock={setStock} want={want} />
            : <Orders key={want} orders={orders} setOrders={setOrders} want={want} />}
        </div>
      </SidebarInset>
      <TabBar className="md:hidden">
        {places.map((p) => <TabBarItem key={p.href} href={p.href} active={p.active} icon={<Picture name={p.icon} size={28} coloured={p.active} />}>{p.name}</TabBarItem>)}
      </TabBar>
    </SidebarProvider>
  )
}
