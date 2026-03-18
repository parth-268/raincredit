import { Droplets, Bell, User } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export type TabId = "dashboard" | "marketplace" | "bills" | "sensors";

const tabs: { id: TabId; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "marketplace", label: "Marketplace" },
  { id: "bills", label: "Bills" },
  { id: "sensors", label: "Sensors" },
];

// NOTE: Parent component should initialize activeTab like:
// const [activeTab, setActiveTab] = useState(
//   () => localStorage.getItem("raincredit_active_tab") || "dashboard"
// );
interface NavbarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const Navbar = ({ activeTab, onTabChange }: NavbarProps) => {
  useEffect(() => {
    localStorage.setItem("raincredit_active_tab", activeTab);
  }, [activeTab]);
  return (
    <nav className="sticky top-0 z-[100] border-b border-border bg-background/95 backdrop-blur-lg">
      <div className="w-full flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-water">
            <Droplets className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-display text-xl font-bold text-foreground">
              RainCredit
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-mono">
              LIVE
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`relative rounded-lg px-4 py-2 font-body text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "text-primary bg-primary/10"
                  : "text-foreground hover:text-primary hover:bg-muted/60"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-primary" />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="relative text-muted-foreground"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />
          </Button>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary">
            <User className="h-4 w-4 text-primary-foreground" />
          </div>
        </div>
      </div>

      {/* Mobile tabs */}
      <div className="flex overflow-x-auto border-t border-border md:hidden">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 whitespace-nowrap px-4 py-3 font-body text-xs font-medium transition-colors ${
              activeTab === tab.id
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
