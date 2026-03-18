import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Receipt } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface RedeemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  maxCredits: number;
  onRedeem: (amount: number) => void;
}

const RedeemDialog = ({
  open,
  onOpenChange,
  maxCredits,
  onRedeem,
}: RedeemDialogProps) => {
  const [amount, setAmount] = useState([Math.floor(maxCredits * 0.5)]);
  const [confirmed, setConfirmed] = useState(false);

  const billReduction = amount[0] * 0.92;

  const handleRedeem = () => {
    setConfirmed(true);
    setTimeout(() => {
      onRedeem(amount[0]);
      setConfirmed(false);
      setAmount([Math.floor(maxCredits * 0.5)]);
    }, 2000);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        onOpenChange(o);
        if (!o) setConfirmed(false);
      }}
    >
      <DialogContent className="sm:max-w-md">
        <AnimatePresence mode="wait">
          {confirmed ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center py-8"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10">
                <CheckCircle2 className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground">
                Redemption Successful!
              </h3>
              <p className="mt-2 text-center font-body text-sm text-muted-foreground">
                ₹{amount[0].toFixed(2)} credits redeemed against your BWSSB
                water bill.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <DialogHeader>
                <DialogTitle className="font-display flex items-center gap-2">
                  <Receipt className="h-5 w-5 text-primary" />
                  Redeem Against Water Bill
                </DialogTitle>
                <DialogDescription className="font-body">
                  Choose how many credits to apply to your next BWSSB municipal
                  water bill.
                </DialogDescription>
              </DialogHeader>

              <div className="mt-6 space-y-6">
                <div className="rounded-xl bg-muted p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-body text-sm text-muted-foreground">
                      Credits to redeem
                    </span>
                    <span className="font-display text-2xl font-bold text-foreground">
                      ₹{amount[0].toFixed(2)}
                    </span>
                  </div>
                  <Slider
                    className="mt-4"
                    value={amount}
                    onValueChange={setAmount}
                    min={10}
                    max={Math.floor(maxCredits)}
                    step={1}
                  />
                  <div className="mt-2 flex justify-between font-body text-xs text-muted-foreground">
                    <span>₹10</span>
                    <span>₹{Math.floor(maxCredits)}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between font-body text-sm">
                    <span className="text-muted-foreground">
                      Bill reduction
                    </span>
                    <span className="font-semibold text-secondary">
                      −₹{billReduction.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between font-body text-sm">
                    <span className="text-muted-foreground">
                      Platform fee (8%)
                    </span>
                    <span className="text-muted-foreground">
                      ₹{(amount[0] * 0.08).toFixed(2)}
                    </span>
                  </div>
                  <div className="border-t border-border pt-2">
                    <div className="flex justify-between font-display text-sm font-semibold">
                      <span className="text-foreground">Remaining credits</span>
                      <span className="text-foreground">
                        ₹{(maxCredits - amount[0]).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleRedeem}
                  className="w-full gradient-water font-display font-semibold text-primary-foreground"
                >
                  Confirm Redemption
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
};

export default RedeemDialog;
