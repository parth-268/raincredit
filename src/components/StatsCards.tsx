import { motion } from "framer-motion";
import { Droplets, Building2, Receipt, Activity } from "lucide-react";

const stats = [
  {
    title: "This Month",
    value: "8,240 L",
    change: "+18%",
    changePositive: true,
    icon: Droplets,
    description: "Litres harvested",
    variant: "water" as const,
  },
  {
    title: "Marketplace",
    value: "₹2,140",
    change: "3 buyers",
    changePositive: true,
    icon: Building2,
    description: "Credits sold to corporates",
    variant: "eco" as const,
  },
  {
    title: "Bill Savings",
    value: "₹1,860",
    change: "−22% bill",
    changePositive: true,
    icon: Receipt,
    description: "Municipal bill reduction",
    variant: "eco" as const,
  },
  {
    title: "Sensor Status",
    value: "Active",
    change: "98.2% uptime",
    changePositive: true,
    icon: Activity,
    description: "Tank sensor online",
    variant: "default" as const,
  },
];

const variantStyles = {
  water: "bg-primary/10 text-primary",
  eco: "bg-secondary/10 text-secondary",
  default: "bg-accent/10 text-accent",
};

const StatsCards = () => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 * i + 0.3 }}
          className="group rounded-2xl border border-border bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover"
        >
          <div className="mb-3 flex items-center justify-between">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl ${variantStyles[stat.variant]}`}
            >
              <stat.icon className="h-5 w-5" />
            </div>
            <span className="rounded-full bg-secondary/10 px-2 py-0.5 font-body text-xs font-medium text-secondary">
              {stat.change}
            </span>
          </div>
          <h4 className="font-body text-sm text-muted-foreground">
            {stat.title}
          </h4>
          <p className="font-display text-2xl font-bold text-foreground">
            {stat.value}
          </p>
          <p className="mt-1 font-body text-xs text-muted-foreground">
            {stat.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsCards;
