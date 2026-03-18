import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  ArrowUpRight,
  TrendingUp,
  Star,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const defaultBuyers = [
  {
    name: "Tata Sustainability",
    logo: "T",
    rating: 4.8,
    demand: 500,
    price: 12.4,
    verified: true,
    tag: "ESG Leader",
  },
  {
    name: "Infosys Green Fund",
    logo: "I",
    rating: 4.6,
    demand: 1200,
    price: 11.8,
    verified: true,
    tag: "Bulk Buyer",
  },
  {
    name: "Reliance Water+",
    logo: "R",
    rating: 4.5,
    demand: 800,
    price: 13.1,
    verified: true,
    tag: "Premium",
  },
  {
    name: "HDFC ESG Portfolio",
    logo: "H",
    rating: 4.3,
    demand: 300,
    price: 10.9,
    verified: false,
    tag: "New",
  },
];

const defaultListings = [
  {
    household: "Babu Mosai ",
    litres: 8240,
    credits: 82,
    price: 12.0,
    location: "Bengaluru",
    daysAgo: 2,
  },
  {
    household: "Rajesh K.",
    litres: 15600,
    credits: 156,
    price: 11.5,
    location: "Chennai",
    daysAgo: 5,
  },
  {
    household: "Anita S.",
    litres: 4800,
    credits: 48,
    price: 13.2,
    location: "Mumbai",
    daysAgo: 1,
  },
];

const MarketplacePanel = () => {
  const [buyers, setBuyers] = useState(() => {
    const stored = localStorage.getItem("raincredit_buyers");
    return stored ? JSON.parse(stored) : defaultBuyers;
  });

  const [listings, setListings] = useState(() => {
    const stored = localStorage.getItem("raincredit_listings");
    return stored ? JSON.parse(stored) : defaultListings;
  });

  const [sellAmount, setSellAmount] = useState("");

  useEffect(() => {
    localStorage.setItem("raincredit_buyers", JSON.stringify(buyers));
  }, [buyers]);

  useEffect(() => {
    localStorage.setItem("raincredit_listings", JSON.stringify(listings));
  }, [listings]);

  const handleSell = (buyerName: string) => {
    const creditsToSell = Math.floor(Math.random() * 100) + 20;

    const newListing = {
      household: "You",
      litres: creditsToSell * 100,
      credits: creditsToSell,
      price: 12.2,
      location: "Your City",
      daysAgo: 0,
    };

    setListings([newListing, ...listings]);

    toast.success(`Sell order placed with ${buyerName}`, {
      description: `${creditsToSell} credits listed in marketplace.`,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div>
        <h3 className="font-display text-lg font-semibold text-foreground">
          Corporate Buyers
        </h3>
        <div className="flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              localStorage.removeItem("raincredit_buyers");
              localStorage.removeItem("raincredit_listings");
              window.location.reload();
            }}
          >
            Reset Demo
          </Button>
        </div>
        <p className="font-body text-sm text-muted-foreground">
          Sell your verified credits to corporates for ESG reporting
        </p>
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
                    <h4 className="font-display text-sm font-semibold text-foreground">
                      {buyer.name}
                    </h4>
                    {buyer.verified && (
                      <ShieldCheck className="h-4 w-4 text-primary" />
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-accent text-accent" />
                    <span className="font-body text-xs text-muted-foreground">
                      {buyer.rating}
                    </span>
                  </div>
                </div>
              </div>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 font-body text-xs font-medium text-primary">
                {buyer.tag}
              </span>
            </div>

            <div className="mb-4 flex justify-between font-body text-sm">
              <div>
                <span className="text-muted-foreground">Demand</span>
                <p className="font-display font-semibold text-foreground">
                  {buyer.demand} credits
                </p>
              </div>
              <div className="text-right">
                <span className="text-muted-foreground">Offering</span>
                <p className="font-display font-semibold text-secondary">
                  ₹{buyer.price}/credit
                </p>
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
        <h3 className="mb-4 font-display text-lg font-semibold text-foreground">
          Open Listings
        </h3>
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-4 py-3 text-left font-body text-xs font-medium text-muted-foreground">
                  Household
                </th>
                <th className="px-4 py-3 text-left font-body text-xs font-medium text-muted-foreground">
                  Harvested
                </th>
                <th className="px-4 py-3 text-left font-body text-xs font-medium text-muted-foreground">
                  Credits
                </th>
                <th className="px-4 py-3 text-left font-body text-xs font-medium text-muted-foreground">
                  Price
                </th>
                <th className="px-4 py-3 text-left font-body text-xs font-medium text-muted-foreground">
                  Location
                </th>
              </tr>
            </thead>
            <tbody>
              {listings.map((l, i) => (
                <tr
                  key={i}
                  className="border-b border-border last:border-0 transition-colors hover:bg-muted/30"
                >
                  <td className="px-4 py-3 font-display text-sm font-medium text-foreground">
                    {l.household}
                  </td>
                  <td className="px-4 py-3 font-body text-sm text-muted-foreground">
                    {l.litres.toLocaleString()} L
                  </td>
                  <td className="px-4 py-3 font-display text-sm font-semibold text-foreground">
                    {l.credits}
                  </td>
                  <td className="px-4 py-3 font-display text-sm font-semibold text-secondary">
                    ₹{l.price}
                  </td>
                  <td className="px-4 py-3 font-body text-sm text-muted-foreground">
                    {l.location}
                  </td>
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
