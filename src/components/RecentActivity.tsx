import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";

const activities = [
  {
    type: "harvest",
    title: "Rainwater Harvested",
    amount: "+1,240 L",
    credits: "+12.4 credits",
    time: "2 hours ago",
    status: "verified",
  },
  {
    type: "sale",
    title: "Credits Sold — Tata ESG",
    amount: "₹840",
    credits: "−84 credits",
    time: "Yesterday",
    status: "verified",
  },
  {
    type: "redeem",
    title: "Bill Redemption — BWSSB",
    amount: "−₹620",
    credits: "−62 credits",
    time: "3 days ago",
    status: "verified",
  },
  {
    type: "harvest",
    title: "Rainwater Harvested",
    amount: "+3,800 L",
    credits: "+38 credits",
    time: "5 days ago",
    status: "pending",
  },
];

const typeIcons = {
  harvest: ArrowDownLeft,
  sale: ArrowUpRight,
  redeem: CheckCircle2,
};

const RecentActivity = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-2xl border border-border bg-card p-6 shadow-card"
    >
      <h3 className="mb-4 font-display text-lg font-semibold text-foreground">
        Recent Activity
      </h3>
      <div className="space-y-4">
        {activities.map((activity, i) => {
          const Icon = typeIcons[activity.type as keyof typeof typeIcons];
          return (
            <div key={i} className="flex items-center gap-4">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  activity.type === "harvest"
                    ? "bg-primary/10 text-primary"
                    : activity.type === "sale"
                      ? "bg-secondary/10 text-secondary"
                      : "bg-secondary/10 text-secondary"
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="truncate font-display text-sm font-medium text-foreground">
                  {activity.title}
                </p>
                <p className="font-body text-xs text-muted-foreground">
                  {activity.time}
                </p>
              </div>
              <div className="text-right">
                <p className="font-display text-sm font-semibold text-foreground">
                  {activity.amount}
                </p>
                <div className="flex items-center justify-end gap-1">
                  {activity.status === "pending" ? (
                    <Clock className="h-3 w-3 text-accent" />
                  ) : (
                    <CheckCircle2 className="h-3 w-3 text-secondary" />
                  )}
                  <span
                    className={`font-body text-xs ${activity.status === "pending" ? "text-accent" : "text-muted-foreground"}`}
                  >
                    {activity.credits}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default RecentActivity;
