import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { TrendingUp } from "lucide-react";

const defaultData = [
  { month: "Jan", value: 8.2 },
  { month: "Feb", value: 7.8 },
  { month: "Mar", value: 9.1 },
  { month: "Apr", value: 8.5 },
  { month: "May", value: 10.2 },
  { month: "Jun", value: 11.8 },
  { month: "Jul", value: 14.5 },
  { month: "Aug", value: 16.2 },
  { month: "Sep", value: 15.1 },
  { month: "Oct", value: 13.8 },
  { month: "Nov", value: 12.4 },
  { month: "Dec", value: 10.1 },
];

const MarketChart = () => {
  const [data, setData] = useState(() => {
    const stored = localStorage.getItem("raincredit_market");
    return stored ? JSON.parse(stored) : defaultData;
  });

  // Persist
  useEffect(() => {
    localStorage.setItem("raincredit_market", JSON.stringify(data));
  }, [data]);

  // Simulate live market updates (small random walk)
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev: any[]) =>
        prev.map((d, i) => {
          // more volatility mid-year (monsoon narrative)
          const volatility = i >= 5 && i <= 8 ? 0.8 : 0.4;
          const delta = (Math.random() - 0.5) * volatility;
          const next = Math.max(5, Math.min(20, +(d.value + delta).toFixed(2)));
          return { ...d, value: next };
        }),
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-2xl border border-border bg-card p-6 shadow-card"
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground">
            Credit Market Value
          </h3>
          <p className="font-body text-sm text-muted-foreground">
            ₹ per credit · 12 months
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-full bg-secondary/10 px-3 py-1">
            <TrendingUp className="h-4 w-4 text-secondary" />
            <span className="font-display text-sm font-semibold text-secondary">
              +23.2%
            </span>
          </div>
          <button
            onClick={() => {
              localStorage.removeItem("raincredit_market");
              setData(defaultData);
            }}
            className="text-xs px-3 py-1 rounded-full border border-border hover:bg-muted transition"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="waterGradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="hsl(200, 98%, 39%)"
                  stopOpacity={0.2}
                />
                <stop
                  offset="100%"
                  stopColor="hsl(200, 98%, 39%)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 12,
                fill: "hsl(215, 16%, 47%)",
                fontFamily: "Public Sans",
              }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 12,
                fill: "hsl(215, 16%, 47%)",
                fontFamily: "Public Sans",
              }}
              tickFormatter={(v) => `₹${v}`}
            />
            <Tooltip
              contentStyle={{
                background: "hsl(0, 0%, 100%)",
                border: "1px solid hsl(214, 32%, 91%)",
                borderRadius: "12px",
                fontFamily: "Inter",
                fontSize: "13px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
              }}
              formatter={(value: number) => [
                `₹${value.toFixed(1)}`,
                "Credit Value",
              ]}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="hsl(200, 98%, 39%)"
              strokeWidth={2.5}
              fill="url(#waterGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default MarketChart;
