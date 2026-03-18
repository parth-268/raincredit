import { motion } from "framer-motion";
import {
  Droplets,
  ArrowRight,
  CloudRain,
  Repeat,
  Receipt,
  ChevronRight,
  Zap,
  Shield,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: CloudRain,
    title: "Earn credits",
    desc: "Every litre of rainwater your roof harvests is measured by IoT sensors and converted into RAIN tokens automatically.",
    accent: "primary",
  },
  {
    icon: Repeat,
    title: "Trade on marketplace",
    desc: "Sell your credits to corporates who need water-neutrality certificates for ESG compliance and carbon reporting.",
    accent: "secondary",
  },
  {
    icon: Receipt,
    title: "Reduce your bill",
    desc: "Redeem RAIN tokens directly against your municipal water bill — instant savings, zero paperwork.",
    accent: "accent",
  },
];

const steps = [
  {
    num: "01",
    title: "Install sensor",
    desc: "A simple IoT sensor attaches to your rainwater tank in under 30 minutes.",
    icon: Zap,
  },
  {
    num: "02",
    title: "Harvest rainwater",
    desc: "Your rooftop collects rain naturally. The sensor tracks every litre in real-time.",
    icon: CloudRain,
  },
  {
    num: "03",
    title: "Earn RAIN tokens",
    desc: "Credits are issued automatically based on verified, tamper-proof harvesting data.",
    icon: Shield,
  },
  {
    num: "04",
    title: "Redeem or sell",
    desc: "Offset your water bill or sell tokens to corporates on the open marketplace.",
    icon: Globe,
  },
];

const stats = [
  { value: "48M", label: "litres tracked", suffix: "L" },
  { value: "₹1.9", label: "paid to households", suffix: "Cr" },
  { value: "320", label: "corporate buyers", suffix: "+" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden gradient-hero px-6 py-28 md:py-40">
        {/* Decorative orbs */}
        <div className="pointer-events-none absolute right-[-10%] top-[-20%] h-[600px] w-[600px] rounded-full bg-primary/10 blur-3xl animate-float" />
        <div className="pointer-events-none absolute left-[-15%] bottom-[-30%] h-[500px] w-[500px] rounded-full bg-secondary/10 blur-3xl animate-float-delayed" />

        {/* Grid pattern overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, hsl(0 0% 100%) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <motion.div
          className="relative mx-auto max-w-4xl text-center"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div
            variants={fadeUp}
            className="mb-8 inline-flex items-center gap-2 rounded-full glass px-5 py-2 text-sm font-medium text-primary-foreground/80"
          >
            <Droplets className="h-4 w-4 text-primary-foreground/60" />
            India's first water credit marketplace
            <ChevronRight className="h-3 w-3 text-primary-foreground/40" />
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-display text-4xl font-black leading-[1.08] tracking-tight text-primary-foreground md:text-6xl lg:text-7xl"
          >
            Your roof is a<br className="hidden sm:block" /> water factory.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="font-display text-2xl md:text-3xl font-bold text-primary-foreground/50 mt-3"
          >
            RainCredit pays you to run it.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-xl font-body text-base text-primary-foreground/50 leading-relaxed md:text-lg"
          >
            Earn money for every litre of rainwater you harvest. Trade credits
            with corporates. Reduce your water bill.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              size="lg"
              onClick={() => navigate("/dashboard")}
              className="bg-primary-foreground text-foreground font-display font-semibold text-sm px-8 h-12 rounded-xl hover:bg-primary-foreground/90 shadow-lg hover:shadow-xl transition-all"
            >
              Register your household
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="ghost"
              onClick={() => navigate("/corporate")}
              className="text-primary-foreground/70 font-display font-semibold text-sm px-8 h-12 rounded-xl hover:text-primary-foreground hover:bg-primary-foreground/10"
            >
              I'm a corporate buyer
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats bar */}
      <section className="border-b border-border bg-card">
        <motion.div
          className="mx-auto flex max-w-5xl flex-col items-center justify-around gap-8 px-6 py-10 sm:flex-row"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={container}
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="text-center">
              <p className="font-display text-4xl font-extrabold text-foreground">
                {s.value}
                <span className="text-primary ml-1 text-lg font-bold">
                  {s.suffix}
                </span>
              </p>
              <p className="font-body text-sm text-muted-foreground mt-1">
                {s.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Feature cards */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={container}
          className="text-center mb-16"
        >
          <motion.p
            variants={fadeUp}
            className="font-body text-sm font-semibold uppercase tracking-[0.15em] text-primary mb-3"
          >
            Features
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl md:text-4xl font-bold text-foreground"
          >
            How RainCredit works for you
          </motion.h2>
        </motion.div>
        <motion.div
          className="grid gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={container}
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group relative rounded-2xl border border-border bg-card p-8 shadow-card transition-shadow hover:shadow-card-hover overflow-hidden"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/3 transition-transform group-hover:scale-150" />
              <div
                className={`relative mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${f.accent === "primary" ? "bg-primary/10" : f.accent === "secondary" ? "bg-secondary/10" : "bg-accent/10"}`}
              >
                <f.icon
                  className={`h-6 w-6 ${f.accent === "primary" ? "text-primary" : f.accent === "secondary" ? "text-secondary" : "text-accent"}`}
                />
              </div>
              <h3 className="relative mb-2 font-display text-lg font-semibold text-foreground">
                {f.title}
              </h3>
              <p className="relative font-body text-sm leading-relaxed text-muted-foreground">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How it works */}
      <section className="gradient-subtle px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={container}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeUp}
              className="font-body text-sm font-semibold uppercase tracking-[0.15em] text-secondary mb-3"
            >
              Process
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl md:text-4xl font-bold text-foreground"
            >
              From rooftop to revenue
            </motion.h2>
          </motion.div>
          <motion.div
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={container}
          >
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                variants={fadeUp}
                className="relative rounded-2xl bg-card p-6 shadow-card border border-border"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display text-4xl font-black text-primary/10">
                    {s.num}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/5">
                    <s.icon className="h-4 w-4 text-primary" />
                  </div>
                </div>
                <h4 className="font-display text-sm font-bold text-foreground">
                  {s.title}
                </h4>
                <p className="mt-2 font-body text-xs leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
                {i < 3 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                    <ChevronRight className="h-5 w-5 text-border" />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl rounded-3xl gradient-hero p-12 md:p-16 text-center relative overflow-hidden"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-foreground/5 blur-2xl" />
          <h2 className="relative font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Start earning from your roof today
          </h2>
          <p className="relative font-body text-primary-foreground/50 mb-8 max-w-md mx-auto">
            Join 1,240+ households across India already turning rainwater into
            real income.
          </p>
          <Button
            size="lg"
            onClick={() => navigate("/dashboard")}
            className="relative bg-primary-foreground text-foreground font-display font-semibold text-sm px-10 h-12 rounded-xl hover:bg-primary-foreground/90"
          >
            Get started free
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card px-6 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg gradient-water">
              <Droplets className="h-3.5 w-3.5 text-primary-foreground" />
            </div>
            <span className="font-display text-sm font-bold text-foreground tracking-tight">
              RainCredit
            </span>
            <span className="text-border mx-2">·</span>
            <span className="font-body text-xs text-muted-foreground">
              Every drop earns
            </span>
          </div>
          <p className="font-body text-xs text-muted-foreground/60">
            © 2024 RainCredit. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
