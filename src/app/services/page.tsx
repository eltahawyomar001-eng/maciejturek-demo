"use client";

import { motion } from "framer-motion";
import {
  Search,
  BarChart3,
  Rocket,
  ArrowRight,
  Check,
  Star,
  Clock,
  MessageSquare,
  Zap,
  Target,
  LineChart,
  Layers,
} from "lucide-react";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 70, damping: 20 },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const services = [
  {
    icon: Search,
    name: "Growth Audit",
    price: "€1,490",
    period: "one-time",
    tagline: "Find what's broken before you scale what's not working.",
    description:
      "A comprehensive, data-driven teardown of your entire growth funnel — from first touch to retained customer. You'll walk away with a prioritized roadmap of exactly what to fix and in what order.",
    duration: "2 weeks",
    deliverables: [
      "Full-funnel conversion analysis",
      "Competitor benchmarking report",
      "User journey mapping & friction audit",
      "Prioritized action roadmap (30/60/90 day)",
      "60-minute strategy presentation call",
    ],
    idealFor: "Companies unsure where their growth bottlenecks are, or teams preparing for their next funding round.",
    featured: false,
  },
  {
    icon: Rocket,
    name: "Conversion Funnel Fix",
    price: "€4,999",
    period: "/ 3 months",
    tagline: "Hands-on optimization from top of funnel to checkout.",
    description:
      "I embed with your team for 3 months to systematically optimize every step of your conversion funnel. This isn't advice — it's execution. I run the experiments, analyze the data, and ship the improvements.",
    duration: "3 months",
    deliverables: [
      "Everything in the Growth Audit",
      "Weekly A/B test design & execution",
      "Landing page & onboarding optimization",
      "Pricing & packaging analysis",
      "Direct Slack access for async collaboration",
      "Monthly performance reports with insights",
      "Bi-weekly strategy sync calls",
    ],
    idealFor: "SaaS and e-commerce companies with PMF that need to optimize unit economics before scaling spend.",
    featured: true,
  },
  {
    icon: BarChart3,
    name: "Growth Partnership",
    price: "€1,999",
    period: "/ month",
    tagline: "A senior growth partner on retainer. Always on.",
    description:
      "An ongoing strategic partnership where I act as your fractional Head of Growth. I help set OKRs, design experiments, coach your team, and ensure growth compounds quarter over quarter.",
    duration: "Ongoing",
    deliverables: [
      "Dedicated growth partner",
      "Continuous experiment pipeline",
      "Quarterly OKR planning & review",
      "Growth team coaching & upskilling",
      "Priority async support (< 4h response)",
      "Monthly board-ready growth reports",
      "Ad-hoc strategy sessions",
    ],
    idealFor: "Scaling companies that need senior growth leadership without a full-time VP hire.",
    featured: false,
  },
];

const process = [
  {
    step: "01",
    title: "Discovery Call",
    desc: "We hop on a free 30-minute call to understand your business, goals, and current challenges.",
    icon: MessageSquare,
  },
  {
    step: "02",
    title: "Deep Analysis",
    desc: "I dive into your data, analytics, and funnel to identify the highest-impact opportunities.",
    icon: Search,
  },
  {
    step: "03",
    title: "Strategy & Execution",
    desc: "I build a prioritized roadmap and start executing — running experiments and shipping improvements.",
    icon: Target,
  },
  {
    step: "04",
    title: "Measure & Iterate",
    desc: "We track results weekly, double down on what works, and continuously optimize for compounding growth.",
    icon: LineChart,
  },
];

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="overflow-hidden">
        {/* Hero */}
        <section className="relative pt-32 pb-16 px-5">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge
                variant="secondary"
                className="mb-6 px-4 py-1.5 text-sm font-medium border border-white/30"
                style={{
                  background: "rgba(255,255,255,0.25)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                }}
              >
                <Layers className="h-3.5 w-3.5 mr-1.5 text-brand" />
                Services
              </Badge>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              Growth Engagements That{" "}
              <span className="text-brand">Deliver</span>
            </motion.h1>

            <motion.p
              className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
            >
              Three ways to work together — from a focused audit to an ongoing partnership.
              Pick what fits your stage, upgrade anytime.
            </motion.p>
          </div>
        </section>

        {/* Service Cards */}
        <section className="py-10 px-5">
          <motion.div
            className="mx-auto max-w-5xl space-y-8"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            {services.map((s) => (
              <motion.div key={s.name} variants={fadeUp}>
                <Card
                  className={`border-white/25 overflow-hidden ${s.featured ? "ring-2 ring-brand/40" : ""}`}
                  style={{
                    background: s.featured ? "rgba(15,109,78,0.06)" : "rgba(255,255,255,0.18)",
                    backdropFilter: "blur(30px) saturate(180%)",
                    WebkitBackdropFilter: "blur(30px) saturate(180%)",
                  }}
                >
                  <CardContent className="p-0">
                    <div className="grid md:grid-cols-[1fr_320px]">
                      {/* Left - Details */}
                      <div className="p-7 sm:p-9">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-brand/10 shrink-0">
                            <s.icon className="h-6 w-6 text-brand" />
                          </div>
                          <div>
                            <div className="flex items-center gap-3 flex-wrap">
                              <h2 className="text-2xl font-extrabold text-foreground">{s.name}</h2>
                              {s.featured && (
                                <Badge className="bg-brand text-white border-0">
                                  <Star className="h-3 w-3 mr-1" /> Most Popular
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{s.tagline}</p>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                          {s.description}
                        </p>

                        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                          What You Get
                        </h3>
                        <ul className="space-y-2 mb-6">
                          {s.deliverables.map((d) => (
                            <li key={d} className="flex items-start gap-2 text-sm text-foreground">
                              <Check className="h-4 w-4 text-brand shrink-0 mt-0.5" />
                              {d}
                            </li>
                          ))}
                        </ul>

                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Zap className="h-3.5 w-3.5 text-brand" />
                          <span className="font-medium">Ideal for:</span> {s.idealFor}
                        </div>
                      </div>

                      {/* Right - Pricing sidebar */}
                      <div
                        className="flex flex-col items-center justify-center p-7 sm:p-9 border-t md:border-t-0 md:border-l border-white/20"
                        style={{ background: "rgba(255,255,255,0.06)" }}
                      >
                        <div className="text-center">
                          <div className="flex items-center gap-1.5 justify-center text-muted-foreground mb-2">
                            <Clock className="h-3.5 w-3.5" />
                            <span className="text-xs font-medium">{s.duration}</span>
                          </div>
                          <span className="text-4xl font-extrabold text-foreground">{s.price}</span>
                          <span className="text-sm text-muted-foreground ml-1">{s.period}</span>
                        </div>
                        <Button
                          className={`mt-6 w-full max-w-[200px] ${
                            s.featured ? "bg-brand hover:bg-brand-dark text-white" : "border-white/30"
                          }`}
                          variant={s.featured ? "default" : "outline"}
                          style={
                            !s.featured
                              ? { background: "rgba(255,255,255,0.2)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }
                              : undefined
                          }
                        >
                          Get Started <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Process */}
        <section className="py-20 px-5">
          <motion.div
            className="mx-auto max-w-4xl"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                How It Works
              </h2>
              <p className="mt-3 text-muted-foreground">
                From first call to compounding results in four steps.
              </p>
            </motion.div>

            <motion.div variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {process.map((p) => (
                <motion.div key={p.step} variants={fadeUp}>
                  <Card
                    className="h-full border-white/25 text-center transition-transform duration-300 hover:-translate-y-1"
                    style={{
                      background: "rgba(255,255,255,0.18)",
                      backdropFilter: "blur(30px) saturate(180%)",
                      WebkitBackdropFilter: "blur(30px) saturate(180%)",
                    }}
                  >
                    <CardContent className="p-6">
                      <span className="text-xs font-bold text-brand/60 mb-3 block">{p.step}</span>
                      <div className="flex items-center justify-center h-11 w-11 rounded-xl bg-brand/10 mx-auto mb-4">
                        <p.icon className="h-5 w-5 text-brand" />
                      </div>
                      <h3 className="text-base font-bold text-foreground mb-2">{p.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* CTA */}
        <section className="py-20 px-5">
          <motion.div
            className="mx-auto max-w-3xl text-center"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            <motion.div
              variants={fadeUp}
              className="rounded-2xl border border-white/30 p-10 sm:p-14"
              style={{
                background: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(40px) saturate(180%)",
                WebkitBackdropFilter: "blur(40px) saturate(180%)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
              }}
            >
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground mb-4">
                Not Sure Which Plan Fits?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                Let&apos;s talk through your challenges on a free 30-minute call and I&apos;ll recommend the best path forward.
              </p>
              <Button size="lg" className="bg-brand hover:bg-brand-dark text-white px-10 text-base">
                Book a Free Call <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
}
