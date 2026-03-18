import { motion } from "framer-motion";
import {
  Users,
  Droplets,
  Coins,
  BadgeIndianRupee,
  CheckCircle2,
  XCircle,
  Wifi,
  WifiOff,
  Search,
  ArrowUpRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const kpis = [
  {
    label: "Active households",
    value: "1,240",
    icon: Users,
    color: "bg-primary/8 text-primary",
    sub: "+86 this month",
  },
  {
    label: "Total litres harvested",
    value: "18.4M L",
    icon: Droplets,
    color: "bg-secondary/8 text-secondary",
    sub: "This monsoon season",
  },
  {
    label: "Credits in circulation",
    value: "184,000",
    icon: Coins,
    color: "bg-accent/8 text-accent",
    sub: "₹7.36L market value",
  },
  {
    label: "Revenue saved",
    value: "₹2.3 Cr",
    icon: BadgeIndianRupee,
    color: "bg-secondary/8 text-secondary",
    sub: "vs new infrastructure",
  },
];

const wards = [
  { x: 22, y: 22, status: "high", label: "Ward 3", harvest: "2.1M L" },
  { x: 48, y: 14, status: "high", label: "Ward 7", harvest: "1.8M L" },
  { x: 72, y: 28, status: "medium", label: "Ward 12", harvest: "1.2M L" },
  { x: 32, y: 52, status: "high", label: "Ward 5", harvest: "1.9M L" },
  { x: 62, y: 48, status: "medium", label: "Ward 18", harvest: "980K L" },
  { x: 82, y: 58, status: "low", label: "Ward 22", harvest: "340K L" },
  { x: 18, y: 72, status: "medium", label: "Ward 9", harvest: "1.1M L" },
  { x: 52, y: 73, status: "high", label: "Ward 14", harvest: "1.6M L" },
  { x: 76, y: 78, status: "low", label: "Ward 26", harvest: "280K L" },
  { x: 38, y: 38, status: "high", label: "Ward 1", harvest: "2.4M L" },
];

const wardColors: Record<string, string> = {
  high: "bg-secondary",
  medium: "bg-accent",
  low: "bg-destructive",
};

const households = [
  {
    name: "Priya Mohanty",
    ward: 12,
    sensor: true,
    litres: "8,240",
    tokens: 82,
    verified: true,
  },
  {
    name: "Rajesh Kumar",
    ward: 5,
    sensor: true,
    litres: "15,600",
    tokens: 156,
    verified: true,
  },
  {
    name: "Anita Sharma",
    ward: 3,
    sensor: false,
    litres: "4,800",
    tokens: 48,
    verified: false,
  },
  {
    name: "Suresh Patel",
    ward: 18,
    sensor: true,
    litres: "11,200",
    tokens: 112,
    verified: true,
  },
  {
    name: "Meena Das",
    ward: 7,
    sensor: true,
    litres: "6,900",
    tokens: 69,
    verified: true,
  },
  {
    name: "Vikram Singh",
    ward: 22,
    sensor: false,
    litres: "3,200",
    tokens: 32,
    verified: false,
  },
  {
    name: "Lakshmi Rao",
    ward: 14,
    sensor: true,
    litres: "9,500",
    tokens: 95,
    verified: true,
  },
  {
    name: "Amit Behera",
    ward: 9,
    sensor: true,
    litres: "7,800",
    tokens: 78,
    verified: true,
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

const Admin = () => {
  return (
    <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className="font-body text-xs font-medium uppercase tracking-[0.15em] text-primary mb-1">
          Municipal Admin
        </p>
        <h1 className="font-display text-2xl font-bold text-foreground tracking-tight">
          Bhubaneswar Municipal Corporation
        </h1>
        <p className="font-body text-sm text-muted-foreground mt-0.5">
          Water Credit Programme — Administrative Dashboard
        </p>
      </motion.div>

      {/* KPIs */}
      <motion.div
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {kpis.map((k) => (
          <motion.div
            key={k.label}
            variants={fadeUp}
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
            className="rounded-2xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover"
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${k.color}`}
              >
                <k.icon className="h-5 w-5" />
              </div>
            </div>
            <p className="font-body text-xs text-muted-foreground">{k.label}</p>
            <p className="font-display text-2xl font-bold text-foreground mt-0.5">
              {k.value}
            </p>
            <p className="font-body text-[11px] text-muted-foreground/60 mt-1">
              {k.sub}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Ward map */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl border border-border bg-card p-6 shadow-card"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-5 gap-4">
          <div>
            <h3 className="font-display text-sm font-semibold text-foreground">
              Ward Harvesting Map
            </h3>
            <p className="font-body text-[11px] text-muted-foreground mt-0.5">
              Real-time harvesting intensity by ward
            </p>
          </div>
          <div className="flex items-center gap-5 font-body text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-secondary" /> High
              (&gt;1.5M L)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" /> Medium
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-destructive" /> Low
              (&lt;500K L)
            </span>
          </div>
        </div>
        <div className="relative h-72 rounded-xl bg-muted/30 border border-border overflow-hidden">
          {/* Dot grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "radial-gradient(circle, hsl(215, 14%, 50%) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          {/* Ward dots */}
          {wards.map((w, i) => (
            <motion.div
              key={w.label}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 0.3 + i * 0.06,
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
              className="absolute group cursor-pointer"
              style={{ left: `${w.x}%`, top: `${w.y}%` }}
            >
              <div
                className={`h-4 w-4 rounded-full ${wardColors[w.status]} shadow-md ring-[3px] ring-card transition-transform duration-200 group-hover:scale-[1.6]`}
              />
              {/* Ripple for high */}
              {w.status === "high" && (
                <div
                  className={`absolute inset-0 rounded-full ${wardColors[w.status]} pulse-dot`}
                />
              )}
              {/* Tooltip */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 rounded-lg bg-foreground px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-lg pointer-events-none whitespace-nowrap z-10">
                <p className="text-[11px] font-semibold text-card">{w.label}</p>
                <p className="text-[10px] text-card/60">{w.harvest}</p>
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 rotate-45 bg-foreground" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Households table */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl border border-border bg-card shadow-card overflow-hidden"
      >
        <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="font-display text-sm font-semibold text-foreground">
              Registered Households
            </h3>
            <p className="font-body text-[11px] text-muted-foreground mt-0.5">
              {households.length} households ·{" "}
              {households.filter((h) => h.sensor).length} sensors active
            </p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search household..."
              className="pl-9 h-9 w-52 rounded-lg text-sm font-body"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-t border-border bg-muted/40">
                <th className="px-6 py-3 text-left font-body text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left font-body text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Ward
                </th>
                <th className="px-6 py-3 text-left font-body text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Sensor
                </th>
                <th className="px-6 py-3 text-left font-body text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Litres / month
                </th>
                <th className="px-6 py-3 text-left font-body text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Tokens
                </th>
                <th className="px-6 py-3 text-center font-body text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Verified
                </th>
              </tr>
            </thead>
            <tbody>
              {households.map((h, i) => (
                <motion.tr
                  key={h.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 + i * 0.03 }}
                  className="border-t border-border hover:bg-muted/20 transition-colors group cursor-pointer"
                >
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/5 font-display text-xs font-bold text-primary">
                        {h.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <span className="font-display text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                        {h.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-3.5 font-body text-sm text-muted-foreground">
                    Ward {h.ward}
                  </td>
                  <td className="px-6 py-3.5">
                    {h.sensor ? (
                      <Badge
                        variant="outline"
                        className="border-secondary/20 bg-secondary/5 text-secondary font-body text-[11px] gap-1 rounded-lg"
                      >
                        <Wifi className="h-3 w-3" /> Active
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="border-destructive/20 bg-destructive/5 text-destructive font-body text-[11px] gap-1 rounded-lg"
                      >
                        <WifiOff className="h-3 w-3" /> Offline
                      </Badge>
                    )}
                  </td>
                  <td className="px-6 py-3.5 font-display text-sm font-medium text-foreground">
                    {h.litres}
                  </td>
                  <td className="px-6 py-3.5">
                    <span className="font-display text-sm font-bold text-primary">
                      {h.tokens}
                    </span>
                    <span className="font-body text-[10px] text-muted-foreground ml-1">
                      RAIN
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-center">
                    {h.verified ? (
                      <CheckCircle2 className="h-4.5 w-4.5 text-secondary mx-auto" />
                    ) : (
                      <XCircle className="h-4.5 w-4.5 text-muted-foreground/30 mx-auto" />
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-border flex items-center justify-between">
          <p className="font-body text-xs text-muted-foreground">
            Showing {households.length} of 1,240 households
          </p>
          <button className="font-body text-xs font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1">
            View all <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Admin;
