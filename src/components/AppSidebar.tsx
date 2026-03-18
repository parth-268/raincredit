import {
  Droplets,
  LayoutDashboard,
  Building2,
  Landmark,
  Home,
  ChevronRight,
} from "lucide-react";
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
  SidebarTrigger,
} from "@/components/ui/sidebar";

const navItems = [
  { title: "Home", url: "/", icon: Home, desc: "Landing page" },
  {
    title: "Summary",
    url: "/summary",
    icon: LayoutDashboard,
    desc: "Overview",
  },
  {
    title: "Household Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
    desc: "Overview",
  },
  {
    title: "Corporate",
    url: "/corporate",
    icon: Building2,
    desc: "ESG portal",
  },
  {
    title: "Municipal",
    url: "/admin",
    icon: Landmark,
    desc: "Admin panel",
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  // Force open on first load if collapsed (fallback for demo)
  const isCollapsed = state === "collapsed";
  const collapsed = isCollapsed;
  const location = useLocation();
  const isActive = (url: string) =>
    url === "/" ? location.pathname === "/" : location.pathname.startsWith(url);

  return (
    <Sidebar collapsible="icon" className="w-64 shrink-0">
      <SidebarHeader className="p-4 pb-6 bg-sidebar-background">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1">
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl gradient-water shadow-glow">
              <Droplets className="h-5 w-5 text-primary-foreground" />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-display text-base font-bold text-sidebar-accent-foreground tracking-tight">
                    RainCredit
                  </span>
                  <span className="text-[10px] font-mono text-sidebar-foreground/50">
                    v1
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary animate-pulse" />
                  <p className="text-[11px] leading-none text-sidebar-foreground/50">
                    Sensors Active · RainChain
                  </p>
                </div>
              </div>
            )}
          </div>
          <SidebarTrigger className="text-sidebar-foreground hover:text-sidebar-accent-foreground transition-colors" />
        </div>
      </SidebarHeader>
      <div className="h-px bg-sidebar-border/60 mx-3 mb-2" />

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
                        title={collapsed ? item.title : undefined}
                        className={`group relative rounded-lg transition-all duration-200 hover:bg-sidebar-accent/70 focus:outline-none focus:ring-2 focus:ring-sidebar-ring/40 hover:scale-[1.01] ${
                          active
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : ""
                        }`}
                      >
                        {active && (
                          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-7 w-[3px] rounded-r-full bg-primary shadow-[0_0_10px_hsl(var(--primary)/0.6)]" />
                        )}
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200 ${active ? "bg-primary/15 text-primary" : "text-sidebar-foreground group-hover:text-sidebar-accent-foreground group-hover:bg-sidebar-accent/60"}`}
                        >
                          <item.icon className="h-4 w-4" />
                        </div>
                        {!collapsed && (
                          <div className="flex-1 min-w-0">
                            <span
                              className={`text-sm ${active ? "font-semibold" : "font-medium"}`}
                            >
                              {item.title}
                            </span>
                            <p
                              className={`text-[10px] leading-tight ${active ? "text-sidebar-foreground/70" : "text-sidebar-foreground/40"}`}
                            >
                              {item.desc}
                            </p>
                          </div>
                        )}
                        {!collapsed && active && (
                          <ChevronRight className="h-3.5 w-3.5 text-primary shrink-0" />
                        )}
                        {!collapsed && !active && (
                          <ChevronRight className="h-3.5 w-3.5 text-sidebar-foreground/30 opacity-0 group-hover:opacity-100 transition-opacity" />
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
          <div className="rounded-xl bg-sidebar-accent/70 p-3.5 space-y-2 border border-sidebar-border/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
                <span className="font-body text-[11px] font-semibold text-sidebar-accent-foreground">
                  System Online
                </span>
              </div>
              <span className="text-[10px] font-mono text-sidebar-foreground/70">
                RainChain
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-1">
              <div className="rounded-lg bg-white/5 backdrop-blur-md px-3 py-2 border border-white/10 transition-all duration-200 hover:bg-white/10">
                <p className="text-[9px] uppercase tracking-wide text-sidebar-foreground/50 mb-0.5">
                  Litres
                </p>
                <p className="text-[13px] font-semibold text-white">48M</p>
              </div>

              <div className="rounded-lg bg-white/5 backdrop-blur-md px-3 py-2 border border-white/10 transition-all duration-200 hover:bg-white/10">
                <p className="text-[9px] uppercase tracking-wide text-sidebar-foreground/50 mb-0.5">
                  Homes
                </p>
                <p className="text-[13px] font-semibold text-white">1,240</p>
              </div>
            </div>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
