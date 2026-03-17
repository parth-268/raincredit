import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, ArrowUpRight, TrendingUp, Star, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const buyers = [
  { name: "Tata Sustainability", logo: "T", rating: 4.8, demand: "500 credits", price: "₹12.4/credit", verified: true, tag: "ESG Leader" },
  { name: "Infosys Green Fund", logo: "I", rating: 4.6, demand: "1,200 credits", price: "₹11.8/credit", verified: true, tag: "Bulk Buyer" },
  { name: "Reliance Water+", logo: "R", rating: 4.5, demand: "800 credits", price: "₹13.1/credit", verified: true, tag: "Premium" },
  { name: "HDFC ESG Portfolio", logo: "H", rating: 4.3, demand: "300 credits", price: "₹10.9/credit", verified: false, tag: "New" },
];

const listings = [
  { household: "Priya M.", litres: "8,240 L", credits: 82, price: "₹12.0", location: "Bengaluru", daysAgo: 2 },
  { household: "Rajesh K.", litres: "15,600 L", credits: 156, price: "₹11.5", location: "Chennai", daysAgo: 5 },
  { household: "Anita S.", litres: "4,800 L", credits: 48, price: "₹13.2", location: "Mumbai", daysAgo: 1 },
];

const MarketplacePanel = () => {
  const [sellAmount, setSellAmount] = useState("");

  const handleSell = (buyerName: string) => {
    toast.success(`Sell order placed with ${buyerName}`, {
      description: "You'll receive confirmation within 24 hours.",
    });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h3 className="font-display text-lg font-semibold text-foreground">Corporate Buyers</h3>
        <p className="font-body text-sm text-muted-foreground">Sell your verified credits to corporates for ESG reporting</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {buyers.map((buyer, i) => (
          <motion.div
            key={buyer.name}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="group rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:shadow-card-hover"
          >
            <div className="mb-3 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl gradient-water font-display text-lg font-bold text-primary-foreground">
                  {buyer.logo}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-display text-sm font-semibold text-foreground">{buyer.name}</h4>
                    {buyer.verified && <ShieldCheck className="h-4 w-4 text-primary" />}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-accent text-accent" />
                    <span className="font-body text-xs text-muted-foreground">{buyer.rating}</span>
                  </div>
                </div>
              </div>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 font-body text-xs font-medium text-primary">{buyer.tag}</span>
            </div>

            <div className="mb-4 flex justify-between font-body text-sm">
              <div>
                <span className="text-muted-foreground">Demand</span>
                <p className="font-display font-semibold text-foreground">{buyer.demand}</p>
              </div>
              <div className="text-right">
                <span className="text-muted-foreground">Offering</span>
                <p className="font-display font-semibold text-secondary">{buyer.price}</p>
              </div>
            </div>

            <Button
              onClick={() => handleSell(buyer.name)}
              variant="outline"
              className="w-full font-display text-sm font-semibold transition-all hover:gradient-water hover:text-primary-foreground hover:border-transparent"
            >
              Sell to {buyer.name.split(" ")[0]}
              <ArrowUpRight className="ml-1 h-4 w-4" />
            </Button>
          </motion.div>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="mb-4 font-display text-lg font-semibold text-foreground">Open Listings</h3>
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-4 py-3 text-left font-body text-xs font-medium text-muted-foreground">Household</th>
                <th className="px-4 py-3 text-left font-body text-xs font-medium text-muted-foreground">Harvested</th>
                <th className="px-4 py-3 text-left font-body text-xs font-medium text-muted-foreground">Credits</th>
                <th className="px-4 py-3 text-left font-body text-xs font-medium text-muted-foreground">Price</th>
                <th className="px-4 py-3 text-left font-body text-xs font-medium text-muted-foreground">Location</th>
              </tr>
            </thead>
            <tbody>
              {listings.map((l, i) => (
                <tr key={i} className="border-b border-border last:border-0 transition-colors hover:bg-muted/30">
                  <td className="px-4 py-3 font-display text-sm font-medium text-foreground">{l.household}</td>
                  <td className="px-4 py-3 font-body text-sm text-muted-foreground">{l.litres}</td>
                  <td className="px-4 py-3 font-display text-sm font-semibold text-foreground">{l.credits}</td>
                  <td className="px-4 py-3 font-display text-sm font-semibold text-secondary">{l.price}</td>
                  <td className="px-4 py-3 font-body text-sm text-muted-foreground">{l.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default MarketplacePanel;
