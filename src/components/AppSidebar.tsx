import { Droplets, LayoutDashboard, Building2, Landmark, Home, ChevronRight } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

const navItems = [
  { title: "Home", url: "/", icon: Home, desc: "Landing page" },
  { title: "Household", url: "/dashboard", icon: LayoutDashboard, desc: "Your water wallet" },
  { title: "Corporate", url: "/corporate", icon: Building2, desc: "ESG portal" },
  { title: "Municipal", url: "/admin", icon: Landmark, desc: "Admin panel" },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const isActive = (url: string) => url === "/" ? location.pathname === "/" : location.pathname.startsWith(url);

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4 pb-6">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl gradient-water shadow-glow">
            <Droplets className="h-5 w-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <span className="font-display text-base font-bold text-sidebar-accent-foreground tracking-tight">
                RainCredit
              </span>
              <p className="text-[11px] leading-none text-sidebar-foreground/50 mt-0.5">Every drop earns</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/40 text-[10px] font-semibold uppercase tracking-[0.15em] mb-1">
            Views
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-0.5">
              {navItems.map((item) => {
                const active = isActive(item.url);
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        end={item.url === "/"}
                        className={`group relative rounded-lg transition-all duration-200 hover:bg-sidebar-accent/70 ${active ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""}`}
                        activeClassName="bg-sidebar-accent text-sidebar-accent-foreground"
                      >
                        {active && (
                          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-r-full bg-primary" />
                        )}
                        <div className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${active ? "bg-primary/15 text-primary" : "text-sidebar-foreground group-hover:text-sidebar-accent-foreground"}`}>
                          <item.icon className="h-4 w-4" />
                        </div>
                        {!collapsed && (
                          <div className="flex-1 min-w-0">
                            <span className={`text-sm ${active ? "font-semibold" : "font-medium"}`}>{item.title}</span>
                            <p className={`text-[10px] leading-tight ${active ? "text-sidebar-foreground/70" : "text-sidebar-foreground/40"}`}>{item.desc}</p>
                          </div>
                        )}
                        {!collapsed && active && (
                          <ChevronRight className="h-3.5 w-3.5 text-primary shrink-0" />
                        )}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        {!collapsed && (
          <div className="rounded-xl bg-sidebar-accent/50 p-3.5">
            <div className="flex items-center gap-2 mb-1.5">
              <div className="h-2 w-2 rounded-full bg-secondary pulse-dot" />
              <span className="font-body text-[11px] font-medium text-sidebar-accent-foreground">System Online</span>
            </div>
            <p className="font-body text-[10px] text-sidebar-foreground/50 leading-relaxed">
              48M litres tracked · 1,240 households active
            </p>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
