import { useState } from "react";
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
  const [activeTab, setActiveTab] = useState<TabId>("dashboard");
  const [credits, setCredits] = useState(478.32);
  const [litres, setLitres] = useState(47832);

  const handleRedeem = (amount: number) => {
    setCredits((prev) => prev - amount);
    toast.success(`₹${amount.toFixed(2)} redeemed against your water bill`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Good morning, Priya 👋
          </h2>
          <p className="font-body text-muted-foreground">
            {activeTab === "dashboard" && "Your rooftop harvested 1,240L in the last rainfall."}
            {activeTab === "marketplace" && "3 corporates are actively buying credits today."}
            {activeTab === "bills" && "Your next BWSSB bill is due on 15 April."}
            {activeTab === "sensors" && "All sensors operational. Last sync 2 minutes ago."}
          </p>
        </div>

        {activeTab === "dashboard" && (
          <>
            <div className="mb-8">
              <WaterWallet credits={credits} litres={litres} onRedeem={handleRedeem} />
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

        {activeTab === "marketplace" && <MarketplacePanel />}
        {activeTab === "bills" && <BillsPanel />}
        {activeTab === "sensors" && <SensorsPanel />}
      </main>
    </div>
  );
};

export default Index;
