import { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Droplets,
  FileCheck,
  ShoppingCart,
  Download,
  ArrowUpRight,
  TrendingUp,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const statCards = [
  {
    label: "Credits purchased",
    sublabel: "this quarter",
    value: "1,200",
    icon: ShoppingCart,
    color: "bg-primary/8 text-primary",
    trend: "+340 this month",
  },
  {
    label: "Litres offset",
    sublabel: "total impact",
    value: "120,000 L",
    icon: Droplets,
    color: "bg-secondary/8 text-secondary",
    trend: "= 48 households",
  },
  {
    label: "ESG certificate",
    sublabel: "status",
    value: "Active ✓",
    icon: FileCheck,
    color: "bg-secondary/8 text-secondary",
    trend: "Valid until Dec 2024",
  },
];

const marketplace = [
  {
    city: "Bhubaneswar",
    state: "Odisha",
    available: 4200,
    price: 4.0,
    change: "+2.1%",
  },
  {
    city: "Pune",
    state: "Maharashtra",
    available: 8500,
    price: 3.8,
    change: "-0.5%",
  },
  {
    city: "Jaipur",
    state: "Rajasthan",
    available: 3100,
    price: 4.5,
    change: "+3.8%",
  },
  {
    city: "Indore",
    state: "Madhya Pradesh",
    available: 5600,
    price: 3.6,
    change: "+1.2%",
  },
  {
    city: "Surat",
    state: "Gujarat",
    available: 6800,
    price: 3.9,
    change: "+0.8%",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const Corporate = () => {
  const [buyOpen, setBuyOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedPrice, setSelectedPrice] = useState(0);
  const [qty, setQty] = useState(100);

  const openBuy = (city: string, price: number) => {
    setSelectedCity(city);
    setSelectedPrice(price);
    setQty(100);
    setBuyOpen(true);
  };

  const handleBuy = () => {
    setBuyOpen(false);
    toast.success(`Purchased ${qty} credits from ${selectedCity}`, {
      description: `Total: ₹${(qty * selectedPrice).toLocaleString("en-IN")}. Credits added to your portfolio.`,
    });
  };

  const total = qty * selectedPrice;

  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
      >
        <div>
          <p className="font-body text-xs font-medium uppercase tracking-[0.15em] text-primary mb-1">
            Corporate Portal
          </p>
          <h1 className="font-display text-2xl font-bold text-foreground tracking-tight">
            Mahindra Sustainability Portal
          </h1>
          <p className="font-body text-sm text-muted-foreground mt-0.5">
            Manage your water-neutrality credits and ESG compliance
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() =>
            toast.success("Water neutrality certificate generated", {
              description: "PDF is ready for download.",
            })
          }
          className="font-display font-semibold rounded-xl h-11 px-6 border-border hover:bg-muted transition-all"
        >
          <Download className="mr-2 h-4 w-4" />
          Download Certificate
        </Button>
      </motion.div>

      {/* Stats */}
      <motion.div
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {statCards.map((s) => (
          <motion.div
            key={s.label}
            variants={fadeUp}
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
            className="rounded-2xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover"
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${s.color}`}
              >
                <s.icon className="h-5 w-5" />
              </div>
            </div>
            <p className="font-body text-xs text-muted-foreground">
              {s.label}{" "}
              <span className="text-muted-foreground/60">{s.sublabel}</span>
            </p>
            <p className="font-display text-2xl font-bold text-foreground mt-0.5">
              {s.value}
            </p>
            <p className="font-body text-[11px] text-muted-foreground/60 mt-1">
              {s.trend}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Marketplace table */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl border border-border bg-card shadow-card overflow-hidden"
      >
        <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="font-display text-base font-semibold text-foreground">
              Credit Marketplace
            </h3>
            <p className="font-body text-xs text-muted-foreground mt-0.5">
              Buy verified rainwater credits from cities across India
            </p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search city..."
              className="pl-9 h-9 w-48 rounded-lg text-sm font-body"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-t border-border bg-muted/40">
                <th className="px-6 py-3 text-left font-body text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  City
                </th>
                <th className="px-6 py-3 text-left font-body text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Available
                </th>
                <th className="px-6 py-3 text-left font-body text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Price / Credit
                </th>
                <th className="px-6 py-3 text-left font-body text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Change
                </th>
                <th className="px-6 py-3 text-right font-body text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {marketplace.map((m, i) => (
                <motion.tr
                  key={m.city}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.04 }}
                  className="border-t border-border last:border-b-0 hover:bg-muted/30 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <p className="font-display text-sm font-semibold text-foreground">
                      {m.city}
                    </p>
                    <p className="font-body text-[11px] text-muted-foreground">
                      {m.state}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-display text-sm font-medium text-foreground">
                      {m.available.toLocaleString("en-IN")}
                    </p>
                    <p className="font-body text-[11px] text-muted-foreground">
                      credits
                    </p>
                  </td>
                  <td className="px-6 py-4 font-display text-sm font-bold text-foreground">
                    ₹{m.price.toFixed(1)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${m.change.startsWith("+") ? "bg-secondary/8 text-secondary" : "bg-destructive/8 text-destructive"}`}
                    >
                      {m.change.startsWith("+") ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : null}
                      {m.change}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button
                      size="sm"
                      onClick={() => openBuy(m.city, m.price)}
                      className="gradient-water text-primary-foreground font-display font-semibold rounded-lg h-8 px-5 opacity-80 group-hover:opacity-100 transition-opacity"
                    >
                      Buy
                      <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
                    </Button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Buy dialog */}
      <Dialog open={buyOpen} onOpenChange={setBuyOpen}>
        <DialogContent className="sm:max-w-sm p-0 overflow-hidden">
          <div className="gradient-water p-6 text-primary-foreground">
            <DialogHeader>
              <DialogTitle className="font-display text-lg text-primary-foreground">
                Buy Credits — {selectedCity}
              </DialogTitle>
              <DialogDescription className="font-body text-primary-foreground/60">
                ₹{selectedPrice.toFixed(1)} per credit · Verified supply
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="p-6 space-y-5">
            <div>
              <label className="font-body text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Quantity
              </label>
              <Input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                className="mt-2 font-display text-lg font-bold h-12 rounded-xl"
              />
            </div>
            <div className="rounded-xl bg-muted/50 p-4 space-y-2">
              <div className="flex justify-between font-body text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground font-medium">
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between font-body text-sm">
                <span className="text-muted-foreground">Platform fee (2%)</span>
                <span className="text-foreground font-medium">
                  ₹
                  {(total * 0.02).toLocaleString("en-IN", {
                    maximumFractionDigits: 0,
                  })}
                </span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between">
                <span className="font-display text-sm font-semibold text-foreground">
                  Total
                </span>
                <span className="font-display text-xl font-bold text-foreground">
                  ₹
                  {(total * 1.02).toLocaleString("en-IN", {
                    maximumFractionDigits: 0,
                  })}
                </span>
              </div>
            </div>
            <Button
              onClick={handleBuy}
              className="w-full gradient-water font-display font-semibold text-primary-foreground h-11 rounded-xl"
            >
              Confirm Purchase
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Corporate;
