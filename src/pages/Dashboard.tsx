import { useState, useEffect } from "react";
// --- Engine global state helpers ---
const ENGINE_KEY = "raincredit_engine";

const getEngine = () => {
  const stored = localStorage.getItem(ENGINE_KEY);
  return stored
    ? JSON.parse(stored)
    : { litres: 48200, tokens: 482, rate: 4, value: 1928 };
};

const updateEngine = (engine: any) => {
  localStorage.setItem(ENGINE_KEY, JSON.stringify(engine));
};
import { motion } from "framer-motion";
import {
  Droplets,
  Coins,
  IndianRupee,
  Trophy,
  Wallet,
  Building2,
  ArrowUpRight,
  TrendingUp,
  Clock,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { toast } from "sonner";

const defaultChartData = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1;
  let base: number;
  if (day <= 8) base = 200 + Math.random() * 300;
  else if (day <= 12) base = 500 + Math.random() * 500;
  else if (day <= 22) base = 900 + Math.random() * 700;
  else base = 400 + Math.random() * 400;
  return { day: `${day}`, litres: Math.round(base) };
});

const defaultSensorReadings = [
  { time: "14 Jul 2024, 6:15 AM", litres: 320, tokens: 3.2 },
  { time: "14 Jul 2024, 2:30 PM", litres: 180, tokens: 1.8 },
  { time: "13 Jul 2024, 7:00 AM", litres: 540, tokens: 5.4 },
  { time: "12 Jul 2024, 6:45 AM", litres: 290, tokens: 2.9 },
  { time: "11 Jul 2024, 5:50 PM", litres: 410, tokens: 4.1 },
];

const defaultLeaderboard = [
  { name: "Babu Mosai", ward: 12, tokens: 482, trend: "+12%" },
  { name: "Rajesh Kumar", ward: 12, tokens: 456, trend: "+8%" },
  { name: "Anita Sharma", ward: 12, tokens: 421, trend: "+15%" },
  { name: "Suresh Patel", ward: 12, tokens: 389, trend: "+5%" },
  { name: "Meena Das", ward: 12, tokens: 345, trend: "+9%" },
];

const statCards = [
  {
    label: "Litres harvested",
    sublabel: "this monsoon",
    value: "48,200",
    unit: "L",
    icon: Droplets,
    color: "bg-primary/8 text-primary",
    trend: "+18.2%",
    trendUp: true,
  },
  {
    label: "RAIN tokens",
    sublabel: "earned",
    value: "482",
    unit: "tokens",
    icon: Coins,
    color: "bg-secondary/8 text-secondary",
    trend: "+24.5%",
    trendUp: true,
  },
  {
    label: "Estimated value",
    sublabel: "at current rate",
    value: "₹1,928",
    unit: "",
    icon: IndianRupee,
    color: "bg-accent/8 text-accent",
    trend: "+12.1%",
    trendUp: true,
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

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-border bg-card px-4 py-3 shadow-lg">
        <p className="font-body text-xs text-muted-foreground">Day {label}</p>
        <p className="font-display text-sm font-bold text-foreground">
          {payload[0].value.toLocaleString()} L
        </p>
      </div>
    );
  }
  return null;
};

const Dashboard = () => {
  const [chartData, setChartData] = useState(() => {
    const stored = localStorage.getItem("raincredit_chart");
    return stored ? JSON.parse(stored) : defaultChartData;
  });

  const [sensorReadings, setSensorReadings] = useState(() => {
    const stored = localStorage.getItem("raincredit_sensor");
    return stored ? JSON.parse(stored) : defaultSensorReadings;
  });

  const [leaderboard, setLeaderboard] = useState(() => {
    const stored = localStorage.getItem("raincredit_leaderboard");
    return stored ? JSON.parse(stored) : defaultLeaderboard;
  });

  const [redeemOpen, setRedeemOpen] = useState(false);

  // Engine state
  const [engine, setEngine] = useState(() => getEngine());
  useEffect(() => {
    updateEngine(engine);
    window.dispatchEvent(new Event("raincredit_engine_updated"));
  }, [engine]);

  useEffect(() => {
    localStorage.setItem("raincredit_chart", JSON.stringify(chartData));
  }, [chartData]);

  useEffect(() => {
    localStorage.setItem("raincredit_sensor", JSON.stringify(sensorReadings));
  }, [sensorReadings]);

  useEffect(() => {
    localStorage.setItem("raincredit_leaderboard", JSON.stringify(leaderboard));
  }, [leaderboard]);

  useEffect(() => {
    const interval = setInterval(() => {
      const litresAdded = Math.floor(100 + Math.random() * 500);
      const tokensEarned = +(litresAdded / 100).toFixed(1);

      const newReading = {
        time: new Date().toLocaleString(),
        litres: litresAdded,
        tokens: tokensEarned,
      };

      setSensorReadings((prev: any[]) => [newReading, ...prev.slice(0, 4)]);

      setChartData((prev: any[]) =>
        prev.map((d, i) =>
          i === prev.length - 1
            ? { ...d, litres: Math.floor(300 + Math.random() * 800) }
            : d,
        ),
      );

      setLeaderboard((prev: any[]) =>
        prev.map((p, i) =>
          i === 0
            ? { ...p, tokens: p.tokens + Math.floor(Math.random() * 5) }
            : p,
        ),
      );

      setEngine((prev: any) => {
        const newLitres = prev.litres + litresAdded;
        const newTokens = +(prev.tokens + tokensEarned).toFixed(1);
        const newRate = +(prev.rate + (Math.random() - 0.5) * 0.2).toFixed(2);
        const newValue = +(newTokens * newRate).toFixed(0);
        return {
          litres: newLitres,
          tokens: newTokens,
          rate: newRate,
          value: newValue,
        };
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleRedeem = (type: "bill" | "sell") => {
    setRedeemOpen(false);

    setEngine((prev: any) => {
      let tokensUsed = 0;

      if (type === "bill") {
        tokensUsed = Math.min(prev.tokens, 100);
      } else {
        tokensUsed = Math.min(prev.tokens, 50);
      }

      const newTokens = +(prev.tokens - tokensUsed).toFixed(1);
      const newValue = Math.round(newTokens * prev.rate);

      return {
        ...prev,
        tokens: newTokens,
        value: newValue,
      };
    });

    // 🔥 Broadcast update to all components
    window.dispatchEvent(new Event("raincredit_engine_updated"));

    if (type === "bill") {
      toast.success("Credits applied to your water bill!", {
        description: "Tokens deducted from wallet.",
      });
    } else {
      toast.success("Sell order placed!", {
        description: "Tokens listed in marketplace.",
      });
    }
  };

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
            Household Dashboard
          </p>
          <h1 className="font-display text-2xl font-bold text-foreground tracking-tight">
            Babu Mosai's Home
          </h1>
          <p className="font-body text-sm text-muted-foreground mt-0.5">
            Bhubaneswar Ward 12 · Last sync 2 min ago
          </p>
        </div>
        <div className="flex items-center">
          <Button
            onClick={() => setRedeemOpen(true)}
            className="gradient-water text-primary-foreground font-display font-semibold rounded-xl h-11 px-6 shadow-lg hover:shadow-xl transition-all"
          >
            <Wallet className="mr-2 h-4 w-4" />
            Redeem Credits
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              localStorage.clear();
              window.location.reload();
            }}
            className="ml-2"
          >
            Reset Demo
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              const litresAdded = 1000;
              const tokensEarned = litresAdded / 100;

              setEngine((prev: any) => {
                const newTokens = prev.tokens + tokensEarned;
                return {
                  ...prev,
                  litres: prev.litres + litresAdded,
                  tokens: newTokens,
                  value: Math.round(newTokens * prev.rate),
                };
              });

              toast.success("Rainfall simulated", {
                description: `+${litresAdded}L collected`,
              });
            }}
            className="ml-2"
          >
            Simulate Rain
          </Button>
        </div>
      </motion.div>

      {/* Stat cards */}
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
              <div className="flex items-center gap-1 rounded-full bg-secondary/8 px-2.5 py-1">
                <TrendingUp className="h-3 w-3 text-secondary" />
                <span className="font-body text-[11px] font-semibold text-secondary">
                  {s.trend}
                </span>
              </div>
            </div>
            <p className="font-body text-xs text-muted-foreground">
              {s.label}{" "}
              <span className="text-muted-foreground/60">{s.sublabel}</span>
            </p>
            <p className="font-display text-2xl font-bold text-foreground mt-0.5">
              {s.label === "Litres harvested" && engine.litres.toLocaleString()}
              {s.label === "RAIN tokens" && engine.tokens}
              {s.label === "Estimated value" && `₹${engine.value}`}
              <span className="text-sm font-normal text-muted-foreground ml-1">
                {s.unit}
              </span>
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Chart + Leaderboard */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3 rounded-2xl border border-border bg-card p-6 shadow-card"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display text-sm font-semibold text-foreground">
                Harvesting Activity
              </h3>
              <p className="font-body text-xs text-muted-foreground mt-0.5">
                Daily litres · Last 30 days
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-1.5">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <span className="font-body text-[11px] text-muted-foreground">
                Litres harvested
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart
              data={chartData}
              margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="fillBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="hsl(209, 68%, 54%)"
                    stopOpacity={0.2}
                  />
                  <stop
                    offset="100%"
                    stopColor="hsl(209, 68%, 54%)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(214, 22%, 91%)"
                vertical={false}
              />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 10, fill: "hsl(215, 14%, 50%)" }}
                tickLine={false}
                axisLine={false}
                interval={4}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "hsl(215, 14%, 50%)" }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="litres"
                stroke="hsl(209, 68%, 54%)"
                fill="url(#fillBlue)"
                strokeWidth={2}
                dot={false}
                activeDot={{
                  r: 5,
                  stroke: "hsl(209, 68%, 54%)",
                  strokeWidth: 2,
                  fill: "white",
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 shadow-card"
        >
          <div className="flex items-center gap-2 mb-5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
              <Trophy className="h-4 w-4 text-accent" />
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-foreground">
                Ward 12 Leaderboard
              </h3>
              <p className="font-body text-[11px] text-muted-foreground">
                Top harvesters this season
              </p>
            </div>
          </div>
          <div className="space-y-2">
            {leaderboard.map((h, i) => (
              <motion.div
                key={h.name}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.05 }}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 transition-colors ${i === 0 ? "bg-accent/5 border border-accent/10" : "hover:bg-muted/50"}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${i === 0 ? "gradient-water text-primary-foreground" : i < 3 ? "bg-primary/8 text-primary" : "bg-muted text-muted-foreground"}`}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <span className="font-body text-sm font-medium text-foreground">
                      {h.name}
                    </span>
                    {i === 0 && (
                      <span className="ml-1.5 text-[10px] font-medium text-accent">
                        👑
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-display text-sm font-bold text-foreground">
                    {h.tokens}
                  </span>
                  <span className="font-body text-[10px] text-muted-foreground ml-1">
                    RAIN
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Sensor readings + Rate card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-3 rounded-2xl border border-border bg-card p-6 shadow-card"
        >
          <div className="flex items-center gap-2 mb-5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/8">
              <Clock className="h-4 w-4 text-primary" />
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-foreground">
                Recent Sensor Readings
              </h3>
              <p className="font-body text-[11px] text-muted-foreground">
                Live feed from your tank sensor
              </p>
            </div>
          </div>
          <div className="space-y-2">
            {sensorReadings.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 + i * 0.05 }}
                className="group flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-secondary pulse-dot" />
                  <span className="font-body text-xs text-muted-foreground">
                    {r.time}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-display text-sm font-medium text-foreground">
                    +{r.litres} L
                  </span>
                  <span className="font-display text-xs font-semibold text-secondary rounded-full bg-secondary/8 px-2.5 py-0.5">
                    +{r.tokens} RAIN
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 space-y-4"
        >
          {/* Rate card */}
          <div className="rounded-2xl gradient-hero p-6 text-primary-foreground relative overflow-hidden">
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary-foreground/5 blur-xl" />
            <p className="font-body text-xs text-primary-foreground/50 uppercase tracking-[0.15em] mb-1">
              Current Token Rate
            </p>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl font-black">
                ₹{engine.rate.toFixed(2)}
              </span>
              <span className="font-body text-xs text-primary-foreground/40">
                / RAIN
              </span>
            </div>
            <div className="mt-3 flex items-center gap-1.5 rounded-full bg-secondary/20 px-3 py-1 w-fit">
              <ArrowUpRight className="h-3 w-3 text-secondary" />
              <span className="font-body text-[11px] font-semibold text-secondary">
                +8.2% this week
              </span>
            </div>
          </div>
          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-border bg-card p-4 shadow-card">
              <p className="font-body text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                Next payout
              </p>
              <p className="font-display text-lg font-bold text-foreground">
                ₹{engine.value}
              </p>
              <p className="font-body text-[11px] text-muted-foreground">
                15 Aug 2024
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-4 shadow-card">
              <p className="font-body text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                Sensor uptime
              </p>
              <p className="font-display text-lg font-bold text-secondary">
                99.2%
              </p>
              <p className="font-body text-[11px] text-muted-foreground">
                Last 30 days
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Redeem dialog */}
      <Dialog open={redeemOpen} onOpenChange={setRedeemOpen}>
        <DialogContent className="sm:max-w-md p-0 overflow-hidden">
          <div className="gradient-hero p-6 text-primary-foreground">
            <DialogHeader>
              <DialogTitle className="font-display text-lg text-primary-foreground">
                Redeem RAIN Credits
              </DialogTitle>
              <DialogDescription className="font-body text-primary-foreground/50">
                {engine.tokens} tokens available · ≈ ₹{engine.value} value
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="p-6 space-y-3">
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => handleRedeem("bill")}
              className="flex items-center gap-4 rounded-xl border border-border p-5 w-full text-left transition-all hover:border-primary/30 hover:shadow-card-hover"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/8">
                <Wallet className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-display text-sm font-semibold text-foreground">
                  Offset water bill
                </h4>
                <p className="font-body text-xs text-muted-foreground mt-0.5">
                  Apply credits to your next BWSSB municipal bill
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground shrink-0" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => handleRedeem("sell")}
              className="flex items-center gap-4 rounded-xl border border-border p-5 w-full text-left transition-all hover:border-secondary/30 hover:shadow-card-hover"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/8">
                <Building2 className="h-6 w-6 text-secondary" />
              </div>
              <div className="flex-1">
                <h4 className="font-display text-sm font-semibold text-foreground">
                  Sell to corporate buyer
                </h4>
                <p className="font-body text-xs text-muted-foreground mt-0.5">
                  List on marketplace for ESG-compliant buyers
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground shrink-0" />
            </motion.button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;
