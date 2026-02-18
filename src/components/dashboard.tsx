"use client";

import { motion } from "framer-motion";
import { TrendingDown, TrendingUp, Users, DollarSign, ArrowRight } from "lucide-react";

/* ---- animation helpers ---- */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 80, damping: 18 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1, transition: { type: "spring" as const, stiffness: 100, damping: 16 } },
};

/* ---- sparkline bar data ---- */
const cacBars = [82, 78, 70, 65, 55, 48, 42];
const convBars = [30, 35, 42, 48, 55, 62, 68];
const revBars = [40, 45, 48, 56, 65, 72, 85];

/* ---- funnel stages ---- */
const funnel = [
  { label: "Visitors", value: "24.8K", width: "100%" },
  { label: "Leads", value: "3.2K", width: "52%" },
  { label: "Trials", value: "1.1K", width: "28%" },
  { label: "Customers", value: "486", width: "16%" },
];

function SparkBars({
  bars,
  color,
  delay = 0,
}: {
  bars: number[];
  color: string;
  delay?: number;
}) {
  return (
    <div className="flex items-end gap-[3px] h-10">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          className="w-[6px] rounded-full"
          style={{ background: color }}
          initial={{ height: 0 }}
          whileInView={{ height: `${h}%` }}
          viewport={{ once: true }}
          transition={{
            delay: delay + i * 0.08,
            duration: 0.5,
            ease: [0.34, 1.56, 0.64, 1],
          }}
        />
      ))}
    </div>
  );
}

function AnimatedNumber({ value, suffix = "", prefix = "" }: { value: number; suffix?: string; prefix?: string }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="tabular-nums"
    >
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {prefix}{value}{suffix}
      </motion.span>
    </motion.span>
  );
}

export function Dashboard() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-50px" }}
      className="mx-auto mt-12 max-w-[820px]"
    >
      {/* Dashboard shell */}
      <motion.div
        variants={fadeUp}
        className="rounded-2xl border border-white/30 p-1"
        style={{
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(40px) saturate(180%)",
          WebkitBackdropFilter: "blur(40px) saturate(180%)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.08), 0 0 0 1px rgba(255,255,255,0.2) inset",
        }}
      >
        {/* Title bar */}
        <div className="flex items-center gap-2 px-5 py-3 border-b border-white/20">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-400/60" />
            <span className="h-3 w-3 rounded-full bg-yellow-400/60" />
            <span className="h-3 w-3 rounded-full bg-green-400/60" />
          </div>
          <span className="ml-2 text-xs font-medium text-muted-foreground/70">Growth Dashboard</span>
          <motion.div
            className="ml-auto flex items-center gap-1 rounded-full bg-green-500/10 px-2.5 py-0.5"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            <span className="text-[10px] font-medium text-green-700">Live</span>
          </motion.div>
        </div>

        <div className="p-5 space-y-5">
          {/* Metric cards row */}
          <motion.div
            variants={container}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            {/* CAC */}
            <motion.div
              variants={scaleIn}
              className="rounded-xl border border-white/25 p-4"
              style={{
                background: "rgba(255,255,255,0.2)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-muted-foreground">CAC</span>
                <motion.div
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <TrendingDown className="h-4 w-4 text-green-600" />
                </motion.div>
              </div>
              <div className="text-2xl font-extrabold tracking-tight text-foreground">
                <AnimatedNumber prefix="-" value={18} suffix="%" />
              </div>
              <div className="mt-3">
                <SparkBars bars={cacBars} color="#0f6d4e" delay={0.4} />
              </div>
            </motion.div>

            {/* Conversion */}
            <motion.div
              variants={scaleIn}
              className="rounded-xl border border-white/25 p-4"
              style={{
                background: "rgba(255,255,255,0.2)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-muted-foreground">Conversion</span>
                <motion.div
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                >
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                </motion.div>
              </div>
              <div className="text-2xl font-extrabold tracking-tight text-foreground">
                <AnimatedNumber prefix="+" value={32} suffix="%" />
              </div>
              <div className="mt-3">
                <SparkBars bars={convBars} color="#3b82f6" delay={0.6} />
              </div>
            </motion.div>

            {/* Revenue */}
            <motion.div
              variants={scaleIn}
              className="rounded-xl border border-white/25 p-4"
              style={{
                background: "rgba(255,255,255,0.2)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-muted-foreground">Revenue</span>
                <motion.div
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                >
                  <DollarSign className="h-4 w-4 text-purple-600" />
                </motion.div>
              </div>
              <div className="text-2xl font-extrabold tracking-tight text-foreground">
                <AnimatedNumber prefix="+" value={45} suffix="%" />
              </div>
              <div className="mt-3">
                <SparkBars bars={revBars} color="#8b5cf6" delay={0.8} />
              </div>
            </motion.div>
          </motion.div>

          {/* Funnel visualization */}
          <motion.div
            variants={fadeUp}
            className="rounded-xl border border-white/25 p-5"
            style={{
              background: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Conversion Funnel</span>
              <div className="flex items-center gap-1 text-[10px] text-muted-foreground/60">
                <Users className="h-3 w-3" /> Last 30 days
              </div>
            </div>
            <div className="space-y-2.5">
              {funnel.map((stage, i) => (
                <div key={stage.label} className="flex items-center gap-3">
                  <span className="w-20 text-right text-xs font-medium text-muted-foreground shrink-0">
                    {stage.label}
                  </span>
                  <div className="relative flex-1 h-8">
                    <motion.div
                      className="h-full rounded-lg flex items-center px-3"
                      style={{
                        background: `rgba(15,109,78,${0.15 + i * 0.08})`,
                      }}
                      initial={{ width: 0 }}
                      whileInView={{ width: stage.width }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 1 + i * 0.15,
                        duration: 0.7,
                        ease: [0.34, 1.56, 0.64, 1],
                      }}
                    >
                      <span className="text-xs font-bold text-brand-dark whitespace-nowrap">
                        {stage.value}
                      </span>
                    </motion.div>
                  </div>
                  {i < funnel.length - 1 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1.2 + i * 0.15 }}
                    >
                      <ArrowRight className="h-3 w-3 text-muted-foreground/40 shrink-0" />
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
