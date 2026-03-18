import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Receipt,
  CheckCircle2,
  Clock,
  ArrowDownRight,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const BillsPanel = () => {
  const [bills, setBills] = useState(() => {
    const stored = localStorage.getItem("raincredit_bills");
    if (stored) return JSON.parse(stored);
    return [
      {
        month: "March 2026",
        original: 2400,
        credited: 620,
        status: "paid",
        dueDate: "15 Mar",
      },
      {
        month: "February 2026",
        original: 2100,
        credited: 480,
        status: "paid",
        dueDate: "15 Feb",
      },
      {
        month: "April 2026",
        original: 2600,
        credited: 0,
        status: "upcoming",
        dueDate: "15 Apr",
      },
    ];
  });

  const [engine, setEngine] = useState(() => {
    const stored = localStorage.getItem("raincredit_engine");
    return stored ? JSON.parse(stored) : { tokens: 0, value: 0, rate: 4 };
  });

  useEffect(() => {
    localStorage.setItem("raincredit_bills", JSON.stringify(bills));
  }, [bills]);

  useEffect(() => {
    const sync = () => {
      const updated = JSON.parse(
        localStorage.getItem("raincredit_engine") || "{}",
      );
      setEngine(updated);
    };

    window.addEventListener("raincredit_engine_updated", sync);
    return () => window.removeEventListener("raincredit_engine_updated", sync);
  }, []);

  const totalSaved =
    bills.reduce((sum, b) => sum + b.credited, 0) +
    Math.round(engine.value * 0.05);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground">
            Water Bills
          </h3>
          <p className="font-body text-sm text-muted-foreground">
            BWSSB · Bengaluru
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-secondary/10 px-4 py-2">
            <span className="font-body text-[11px] text-secondary/80">
              Total Saved
            </span>
            <p className="font-display text-xl font-bold text-secondary">
              ₹{totalSaved.toLocaleString()}
            </p>
          </div>
          <Button variant="outline" size="sm" className="rounded-lg">
            View all
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              localStorage.removeItem("raincredit_bills");
              window.location.reload();
            }}
          >
            Reset
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {bills.map((bill, i) => (
          <motion.div
            key={bill.month}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-card transition-all hover:shadow-card-hover hover:scale-[1.01]"
          >
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                bill.status === "paid" ? "bg-secondary/10" : "bg-accent/10"
              }`}
            >
              {bill.status === "paid" ? (
                <CheckCircle2 className="h-5 w-5 text-secondary" />
              ) : (
                <Clock className="h-5 w-5 text-accent" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-display text-sm font-semibold text-foreground">
                  {bill.month}
                </p>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full border ${
                    bill.status === "paid"
                      ? "bg-secondary/10 text-secondary border-secondary/20"
                      : "bg-accent/10 text-accent border-accent/20"
                  }`}
                >
                  {bill.status === "paid" ? "Paid" : "Upcoming"}
                </span>
              </div>
              <p className="font-body text-xs text-muted-foreground">
                Due: {bill.dueDate}
              </p>
            </div>

            <div className="text-right space-y-1">
              <p className="font-display text-base font-semibold text-foreground">
                ₹{(bill.original - bill.credited).toLocaleString()}
                {bill.credited > 0 && (
                  <span className="ml-1 text-xs text-muted-foreground line-through">
                    ₹{bill.original.toLocaleString()}
                  </span>
                )}
              </p>
              {bill.credited > 0 && (
                <div className="flex items-center gap-1 justify-end">
                  <ArrowDownRight className="h-3 w-3 text-secondary" />
                  <span className="font-body text-xs font-medium text-secondary">
                    −₹{bill.credited}
                  </span>
                </div>
              )}
              {bill.status === "upcoming" && (
                <Button
                  size="sm"
                  className="mt-1 rounded-lg"
                  onClick={() => {
                    const creditApplied = Math.floor(bill.original * 0.25);

                    const updatedBills = bills.map((b) =>
                      b.month === bill.month
                        ? {
                            ...b,
                            status: "paid",
                            credited: creditApplied,
                          }
                        : b,
                    );

                    setBills(updatedBills);

                    // deduct from engine
                    setEngine((prev: any) => {
                      const tokensUsed = +(creditApplied / prev.rate).toFixed(
                        1,
                      );
                      const newTokens = Math.max(0, prev.tokens - tokensUsed);
                      const newValue = Math.round(newTokens * prev.rate);

                      const updated = {
                        ...prev,
                        tokens: newTokens,
                        value: newValue,
                      };

                      localStorage.setItem(
                        "raincredit_engine",
                        JSON.stringify(updated),
                      );
                      window.dispatchEvent(
                        new Event("raincredit_engine_updated"),
                      );

                      return updated;
                    });
                  }}
                >
                  Pay now
                </Button>
              )}
            </div>

            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </motion.div>
        ))}
      </div>

      <div className="rounded-xl bg-muted p-5 border border-border/50">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-display text-sm font-semibold text-foreground">
            Savings Projection
          </h4>
          <span className="text-[10px] text-muted-foreground">
            Next 12 months
          </span>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="space-y-1">
            <p className="font-display text-2xl font-bold text-primary">
              ₹6,600
            </p>
            <p className="font-body text-xs text-muted-foreground">
              Annual Savings
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-2xl font-bold text-secondary">
              28%
            </p>
            <p className="font-body text-xs text-muted-foreground">
              Bill Reduction
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-2xl font-bold text-foreground">
              ₹199
            </p>
            <p className="font-body text-xs text-muted-foreground">
              Annual Sub
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BillsPanel;
