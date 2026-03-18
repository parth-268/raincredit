import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Droplets, Menu } from "lucide-react";
import Dashboard from "./pages/Dashboard";
import Corporate from "./pages/Corporate";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import Landing from "./pages/Landing";
import Summary from "./pages/Summary";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: "14px",
            fontSize: "13px",
            fontFamily: "DM Sans, system-ui, sans-serif",
          },
        }}
      />
      <BrowserRouter>
        <SidebarProvider>
          <div className="min-h-screen flex w-full bg-gradient-to-br from-background via-background to-muted/30">
            <AppSidebar />
            <div className="flex-1 flex flex-col min-w-0">
              <header className="sticky top-0 z-[100] h-14 flex items-center border-b border-border bg-background/95 backdrop-blur-xl">
                <SidebarTrigger className="ml-3 text-muted-foreground hover:text-foreground transition-colors">
                  <Menu className="h-5 w-5" />
                </SidebarTrigger>
                <div className="flex items-center gap-3 ml-4">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg gradient-water">
                    <Droplets className="h-3.5 w-3.5 text-primary-foreground" />
                  </div>
                  <div className="flex flex-col leading-tight">
                    <span className="font-display text-sm font-bold text-foreground tracking-tight">
                      RainCredit
                    </span>
                    <span className="text-[10px] text-muted-foreground font-mono">
                      ● SYSTEM LIVE · RainChain v1
                    </span>
                  </div>
                </div>
              </header>
              <main className="flex-1 transition-all duration-300 pt-2">
                <Routes>
                  <Route path="/" element={<Landing />} />
                  <Route
                    path="/summary"
                    element={
                      <div className="max-w-7xl mx-auto w-full px-4 py-6">
                        <Summary />
                      </div>
                    }
                  />
                  <Route
                    path="/dashboard"
                    element={
                      <div className="max-w-7xl mx-auto w-full px-4 py-6">
                        <Dashboard />
                      </div>
                    }
                  />
                  <Route
                    path="/corporate"
                    element={
                      <div className="max-w-7xl mx-auto w-full px-4 py-6">
                        <Corporate />
                      </div>
                    }
                  />
                  <Route
                    path="/admin"
                    element={
                      <div className="max-w-7xl mx-auto w-full px-4 py-6">
                        <Admin />
                      </div>
                    }
                  />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </div>
          </div>
        </SidebarProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
