import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Wifi,
  WifiOff,
  Droplets,
  Thermometer,
  Battery,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const SensorsPanel = () => {
  const [tankLevel, setTankLevel] = useState(68);
  const [flowRate, setFlowRate] = useState(2.4);
  const [lastSync, setLastSync] = useState("2 min ago");
  const [syncing, setSyncing] = useState(false);

  // Simulate live sensor data
  useEffect(() => {
    const interval = setInterval(() => {
      setTankLevel((prev) =>
        Math.min(100, Math.max(0, prev + (Math.random() - 0.45) * 2)),
      );
      setFlowRate((prev) =>
        Math.max(0, +(prev + (Math.random() - 0.5) * 0.3).toFixed(1)),
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      setLastSync("Just now");
      toast.success("Sensor data synced successfully");
    }, 1500);
  };

  const handleSubmitReading = () => {
    toast.success("Manual reading submitted", {
      description: `${tankLevel.toFixed(0)}% tank level recorded. Credits will be issued within 24 hours.`,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground">
            Sensor Dashboard
          </h3>
          <p className="font-body text-sm text-muted-foreground">
            Tank sensor: RCS-4821 · Rooftop Unit
          </p>
        </div>
        <Button
          variant="outline"
          onClick={handleSync}
          disabled={syncing}
          className="font-display text-sm"
        >
          <RefreshCw
            className={`mr-2 h-4 w-4 ${syncing ? "animate-spin" : ""}`}
          />
          {syncing ? "Syncing..." : "Sync Now"}
        </Button>
      </div>

      {/* Live readings */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <motion.div
          className="rounded-2xl border border-border bg-card p-5 shadow-card"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <div className="mb-3 flex items-center justify-between">
            <Droplets className="h-5 w-5 text-primary" />
            <div className="flex items-center gap-1">
              <Wifi className="h-3 w-3 text-secondary" />
              <span className="font-body text-xs text-secondary">Live</span>
            </div>
          </div>
          <p className="font-body text-sm text-muted-foreground">Tank Level</p>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="font-display text-3xl font-bold text-foreground">
              {tankLevel.toFixed(0)}
            </span>
            <span className="font-body text-sm text-muted-foreground">%</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full rounded-full gradient-water"
              animate={{ width: `${tankLevel}%` }}
              transition={{ type: "spring", stiffness: 60 }}
            />
          </div>
        </motion.div>

        <motion.div
          className="rounded-2xl border border-border bg-card p-5 shadow-card"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="mb-3 flex items-center justify-between">
            <Activity className="h-5 w-5 text-secondary" />
            <span className="font-body text-xs text-muted-foreground">
              {lastSync}
            </span>
          </div>
          <p className="font-body text-sm text-muted-foreground">Flow Rate</p>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="font-display text-3xl font-bold text-foreground">
              {flowRate}
            </span>
            <span className="font-body text-sm text-muted-foreground">
              L/min
            </span>
          </div>
          <p className="mt-3 font-body text-xs text-muted-foreground">
            Avg today: 2.1 L/min
          </p>
        </motion.div>

        <motion.div
          className="rounded-2xl border border-border bg-card p-5 shadow-card"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <div className="mb-3 flex items-center justify-between">
            <Battery className="h-5 w-5 text-accent" />
            <span className="rounded-full bg-secondary/10 px-2 py-0.5 font-body text-xs font-medium text-secondary">
              Good
            </span>
          </div>
          <p className="font-body text-sm text-muted-foreground">Battery</p>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="font-display text-3xl font-bold text-foreground">
              87
            </span>
            <span className="font-body text-sm text-muted-foreground">%</span>
          </div>
          <p className="mt-3 font-body text-xs text-muted-foreground">
            ~45 days remaining
          </p>
        </motion.div>
      </div>

      {/* Manual reading */}
      <div className="rounded-xl border border-border bg-card p-5 shadow-card">
        <h4 className="mb-2 font-display text-sm font-semibold text-foreground">
          Submit Manual Reading
        </h4>
        <p className="mb-4 font-body text-sm text-muted-foreground">
          No sensor? Submit your meter reading manually for credit verification.
        </p>
        <div className="flex gap-3">
          <input
            type="number"
            placeholder="Enter litres collected"
            className="flex-1 rounded-xl border border-input bg-background px-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <Button
            onClick={handleSubmitReading}
            className="gradient-water font-display text-sm font-semibold text-primary-foreground"
          >
            Submit
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default SensorsPanel;
