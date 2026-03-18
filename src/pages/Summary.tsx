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
import { getEngine, updateEngine } from "@/lib/engine";

const Summary = () => {
  const [activeTab, setActiveTab] = useState<TabId>(() => {
    return (
      (localStorage.getItem("raincredit_active_tab") as TabId) || "dashboard"
    );
  });

  const [engine, setEngine] = useState(() => getEngine());

  useEffect(() => {
    localStorage.setItem("raincredit_active_tab", activeTab);
  }, [activeTab]);

  useEffect(() => {
    const handler = () => setEngine(getEngine());
    window.addEventListener("raincredit_engine_updated", handler);
    return () =>
      window.removeEventListener("raincredit_engine_updated", handler);
  }, []);

  const handleRedeem = (amount: number) => {
    if (amount > engine.credits) {
      toast.error("Insufficient credits");
      return;
    }

    const updated = {
      ...engine,
      credits: engine.credits - amount,
      litres: engine.litres - Math.floor(amount * 100),
    };

    updateEngine(updated);
    setEngine(updated);
    window.dispatchEvent(new Event("raincredit_engine_updated"));

    toast.success(`₹${amount.toFixed(2)} redeemed`, {
      description: "Applied to your water bill successfully.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="max-w-7xl mx-auto w-full px-2 py-4">
        <div className="mb-10 flex flex-col gap-4">
          <h2 className="font-display text-3xl font-bold text-foreground tracking-tight">
            Good morning, Mr. Babu Mosai 👋
          </h2>
          <div className="flex justify-end">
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
          <p className="font-body text-muted-foreground max-w-xl">
            {activeTab === "dashboard" &&
              "Your rooftop harvested 1,240L in the last rainfall."}
            {activeTab === "marketplace" &&
              "3 corporates are actively buying credits today."}
            {activeTab === "bills" &&
              "Your next BWSSB bill is due on 15 April."}
            {activeTab === "sensors" &&
              "All sensors operational. Last sync 2 minutes ago."}
          </p>
        </div>

        {activeTab === "dashboard" && (
          <>
            <div className="mb-10">
              <WaterWallet
                credits={engine.credits}
                litres={engine.litres}
                onRedeem={handleRedeem}
              />
            </div>
            <div className="mb-8">
              <StatsCards />
            </div>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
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

export default Summary;
