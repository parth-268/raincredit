import { useState, useEffect } from "react";
import Navbar, { TabId } from "@/components/Navbar";
import WaterWallet from "@/components/WaterWallet";
import StatsCards from "@/components/StatsCards";
import MarketChart from "@/components/MarketChart";
import RecentActivity from "@/components/RecentActivity";
import MarketplacePanel from "@/components/MarketplacePanel";
import BillsPanel from "@/components/BillsPanel";
import SensorsPanel from "@/components/SensorsPanel";
import { toast } from "sonner";

const Index = () => {
  const [activeTab, setActiveTab] = useState<TabId>(() => {
    return (
      (localStorage.getItem("raincredit_active_tab") as TabId) || "dashboard"
    );
  });

  const [credits, setCredits] = useState(() => {
    const stored = localStorage.getItem("raincredit_credits");
    return stored ? parseFloat(stored) : 478.32;
  });

  const [litres, setLitres] = useState(() => {
    const stored = localStorage.getItem("raincredit_litres");
    return stored ? parseInt(stored) : 47832;
  });

  useEffect(() => {
    localStorage.setItem("raincredit_active_tab", activeTab);
  }, [activeTab]);

  useEffect(() => {
    localStorage.setItem("raincredit_credits", credits.toString());
  }, [credits]);

  useEffect(() => {
    localStorage.setItem("raincredit_litres", litres.toString());
  }, [litres]);

  const handleRedeem = (amount: number) => {
    if (amount > credits) {
      toast.error("Insufficient credits");
      return;
    }

    setCredits((prev) => prev - amount);
    setLitres((prev) => prev - Math.floor(amount * 100));

    toast.success(`₹${amount.toFixed(2)} redeemed`, {
      description: "Applied to your water bill successfully.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Fallback Navigation Tabs (for visibility/debug) */}
      <div className="flex gap-2 px-4 py-2 border-b border-border bg-background sticky top-0 z-10">
        {["dashboard", "marketplace", "bills", "sensors"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as TabId)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
              activeTab === tab
                ? "bg-primary text-white"
                : "bg-muted text-foreground hover:bg-muted/70"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Good morning, Mr. Mukherjeeee 👋
          </h2>
          <div className="flex justify-end mb-4">
            <button
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="text-xs px-3 py-1 rounded-md border border-border hover:bg-muted transition"
            >
              Reset Demo
            </button>
          </div>
          <p className="font-body text-muted-foreground">
            {activeTab === "dashboard" &&
              "Your rooftop harvested 1,240L in the last rainfall."}
            {activeTab === "marketplace" &&
              "3 corporates are actively buying credits today."}
            {activeTab === "bills" &&
              "Your next BWSSB bill is due on 15 April."}
            {activeTab === "sensors" &&
              "All sensors operational. Last sync 2 minutes ago."}
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Active tab: {activeTab}
          </p>
        </div>

        {activeTab === "dashboard" && (
          <>
            <div className="mb-8">
              <WaterWallet
                credits={credits}
                litres={litres}
                onRedeem={handleRedeem}
              />
            </div>
            <div className="mb-8">
              <StatsCards />
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <MarketChart />
              </div>
              <div className="lg:col-span-2">
                <RecentActivity />
              </div>
            </div>
          </>
        )}

        <>
          {activeTab === "marketplace" && (
            <div className="mt-6">
              <MarketplacePanel />
            </div>
          )}
          {activeTab === "bills" && (
            <div className="mt-6">
              <BillsPanel />
            </div>
          )}
          {activeTab === "sensors" && (
            <div className="mt-6">
              <SensorsPanel />
            </div>
          )}
        </>
      </main>
    </div>
  );
};

export default Index;
