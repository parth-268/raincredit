import { useState } from "react";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp, Shield, Wallet } from "lucide-react";
import RedeemDialog from "@/components/RedeemDialog";

const TARGET_LITRES = 47832;
const TARGET_CREDITS = 478.32;

const AnimatedCounter = ({
  target,
  decimals = 0,
  duration = 2000,
}: {
  target: number;
  decimals?: number;
  duration?: number;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(target * eased);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration]);

  return (
    <span className="tabular-nums">
      {count.toLocaleString("en-IN", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
    </span>
  );
};

export { AnimatedCounter };

interface WaterWalletProps {
  credits: number;
  litres: number;
  onRedeem: (amount: number) => void;
}

const WaterWallet = ({ credits, litres, onRedeem }: WaterWalletProps) => {
  const [redeemOpen, setRedeemOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-2xl gradient-hero p-8 text-primary-foreground shadow-wallet"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary-foreground/5" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-primary-foreground/5" />

        <div className="relative z-10">
          <div className="mb-1 flex items-center gap-2">
            <Shield className="h-4 w-4 text-primary-foreground/70" />
            <span className="font-body text-sm text-primary-foreground/70">
              Verified Water Wallet
            </span>
          </div>

          <div className="mb-6 mt-4">
            <p className="font-body text-sm text-primary-foreground/70">
              Total Litres Harvested
            </p>
            <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-6xl">
              <AnimatedCounter target={litres} />
              <span className="ml-2 text-2xl font-medium text-primary-foreground/60">
                L
              </span>
            </h1>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-body text-sm text-primary-foreground/70">
                Credit Balance
              </p>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-3xl font-bold">
                  ₹<AnimatedCounter target={credits} decimals={2} />
                </span>
                <div className="ml-2 flex items-center gap-1 rounded-full bg-primary-foreground/15 px-2 py-0.5">
                  <TrendingUp className="h-3 w-3" />
                  <span className="text-xs font-medium">+12.4%</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setRedeemOpen(true)}
                className="flex items-center gap-2 rounded-xl bg-primary-foreground/20 px-5 py-2.5 font-display text-sm font-semibold backdrop-blur-sm transition-colors hover:bg-primary-foreground/30"
              >
                <Wallet className="h-4 w-4" />
                Redeem Credits
              </button>
              <button className="flex items-center gap-2 rounded-xl bg-primary-foreground px-5 py-2.5 font-display text-sm font-semibold text-primary transition-colors hover:bg-primary-foreground/90">
                Sell Credits
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      <RedeemDialog
        open={redeemOpen}
        onOpenChange={setRedeemOpen}
        maxCredits={credits}
        onRedeem={(amount) => {
          onRedeem(amount);
          setRedeemOpen(false);
        }}
      />
    </>
  );
};

export default WaterWallet;
