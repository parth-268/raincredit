import { useState } from "react";
import { motion } from "framer-motion";
import { Receipt, CheckCircle2, Clock, ArrowDownRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const bills = [
  { month: "March 2026", original: 2400, credited: 620, status: "paid" as const, dueDate: "15 Mar" },
  { month: "February 2026", original: 2100, credited: 480, status: "paid" as const, dueDate: "15 Feb" },
  { month: "April 2026", original: 2600, credited: 0, status: "upcoming" as const, dueDate: "15 Apr" },
];

const BillsPanel = () => {
  const totalSaved = bills.reduce((sum, b) => sum + b.credited, 0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground">Water Bills</h3>
          <p className="font-body text-sm text-muted-foreground">BWSSB Municipal Water — Bengaluru</p>
        </div>
        <div className="rounded-xl bg-secondary/10 px-4 py-2">
          <span className="font-body text-xs text-secondary">Total Saved</span>
          <p className="font-display text-xl font-bold text-secondary">₹{totalSaved.toLocaleString()}</p>
        </div>
      </div>

      <div className="space-y-3">
        {bills.map((bill, i) => (
          <motion.div
            key={bill.month}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-card transition-all hover:shadow-card-hover"
          >
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
              bill.status === "paid" ? "bg-secondary/10" : "bg-accent/10"
            }`}>
              {bill.status === "paid" ? (
                <CheckCircle2 className="h-5 w-5 text-secondary" />
              ) : (
                <Clock className="h-5 w-5 text-accent" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-display text-sm font-semibold text-foreground">{bill.month}</p>
              <p className="font-body text-xs text-muted-foreground">Due: {bill.dueDate}</p>
            </div>

            <div className="text-right">
              <p className="font-display text-sm text-foreground">
                ₹{(bill.original - bill.credited).toLocaleString()}
                {bill.credited > 0 && (
                  <span className="ml-1 text-xs text-muted-foreground line-through">₹{bill.original.toLocaleString()}</span>
                )}
              </p>
              {bill.credited > 0 && (
                <div className="flex items-center gap-1 justify-end">
                  <ArrowDownRight className="h-3 w-3 text-secondary" />
                  <span className="font-body text-xs font-medium text-secondary">−₹{bill.credited}</span>
                </div>
              )}
            </div>

            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </motion.div>
        ))}
      </div>

      <div className="rounded-xl bg-muted p-5">
        <h4 className="mb-3 font-display text-sm font-semibold text-foreground">Savings Projection</h4>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="font-display text-xl font-bold text-primary">₹6,600</p>
            <p className="font-body text-xs text-muted-foreground">Annual Savings</p>
          </div>
          <div>
            <p className="font-display text-xl font-bold text-secondary">28%</p>
            <p className="font-body text-xs text-muted-foreground">Bill Reduction</p>
          </div>
          <div>
            <p className="font-display text-xl font-bold text-foreground">₹199</p>
            <p className="font-body text-xs text-muted-foreground">Annual Sub</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BillsPanel;
