"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Search,
  BarChart3,
  Rocket,
  Target,
  LineChart,
  Layers,
  Check,
  ArrowRight,
  Star,
  Sparkles,
  Zap,
  Shield,
  MessageSquare,
} from "lucide-react";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Dashboard } from "@/components/dashboard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/* ---- shared animation variants ---- */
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

/* ---- data ---- */
const logos = ["bunq", "bitvavo", "findhotel", "webinterpret", "guudwoman_logo"];

const valueProps = [
  {
    icon: Search,
    title: "Deep-Dive Audit",
    desc: "I analyze every touchpoint of your funnel to uncover hidden revenue leaks and conversion bottlenecks.",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Strategy",
    desc: "No guesswork — every recommendation is backed by analytics, A/B tests, and proven growth frameworks.",
  },
  {
    icon: Rocket,
    title: "Rapid Execution",
    desc: "From insight to impact in weeks, not months. I prioritize quick wins that compound over time.",
  },
];

const features = [
  { icon: Target, text: "Customer Acquisition Cost reduction" },
  { icon: LineChart, text: "Conversion rate optimization" },
  { icon: Layers, text: "Full-funnel strategy & execution" },
  { icon: Shield, text: "Churn prevention & retention" },
  { icon: Zap, text: "Growth experiment sprints" },
  { icon: Sparkles, text: "Product-led growth advisory" },
];

const pricing = [
  {
    name: "Growth Audit",
    price: "€1,490",
    period: "one-time",
    desc: "Comprehensive analysis of your growth funnel with actionable recommendations.",
    features: [
      "Full-funnel teardown",
      "Competitor benchmarking",
      "Prioritized roadmap",
      "60-min strategy call",
    ],
    featured: false,
  },
  {
    name: "Conversion Funnel Fix",
    price: "€4,999",
    period: "/ 3 months",
    desc: "Hands-on optimization of your entire conversion funnel from top to bottom.",
    features: [
      "Everything in Audit",
      "A/B test execution",
      "Weekly sprints",
      "Direct Slack access",
      "Monthly reporting",
    ],
    featured: true,
  },
  {
    name: "Growth Partnership",
    price: "€1,999",
    period: "/ month",
    desc: "Ongoing strategic partner for sustained, compounding growth.",
    features: [
      "Dedicated growth partner",
      "Continuous optimization",
      "Quarterly OKR planning",
      "Team coaching",
      "Priority support",
    ],
    featured: false,
  },
];

const faqs = [
  {
    q: "Who is this for?",
    a: "SaaS companies, e-commerce brands, and tech startups that want to reduce CAC, increase conversion, and build repeatable growth engines.",
  },
  {
    q: "How quickly will I see results?",
    a: "Most clients see measurable improvements within 4-6 weeks. The Growth Audit alone uncovers quick wins you can implement immediately.",
  },
  {
    q: "Do you work with early-stage startups?",
    a: "Yes — the Growth Audit is perfect for startups looking for a clear, prioritized growth strategy without a full-time hire.",
  },
  {
    q: "What makes you different from an agency?",
    a: "I'm a single, senior operator with 15+ years of experience. You get strategic thinking and hands-on execution — no junior account managers, no fluff.",
  },
  {
    q: "Can I upgrade my plan later?",
    a: "Absolutely. Many clients start with the Audit, then move into the Funnel Fix or ongoing Partnership once they see the ROI.",
  },
];

const results = [
  { company: "bunq", stat: "-18%", label: "CAC", secondStat: "-15%", secondLabel: "Churn" },
  { company: "Dyme", stat: "+15%", label: "Growth", secondStat: "+8%", secondLabel: "ROAS" },
  { company: "Awesome Maps", stat: "-28%", label: "CAC", secondStat: "+45%", secondLabel: "Revenue" },
  { company: "Guud", stat: "+12%", label: "Conversion", secondStat: "-8%", secondLabel: "Cart Abandonment" },
];

/* ================================================================== */

export default function Home() {
  return (
    <>
      <Header />

      <main className="overflow-hidden">
        {/* ===================== HERO ===================== */}
        <section className="relative pt-32 pb-20 px-5">
          <div className="mx-auto max-w-4xl text-center">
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
                <Sparkles className="h-3.5 w-3.5 mr-1.5 text-brand" />
                15+ Years of Growth Expertise
              </Badge>
            </motion.div>

            <motion.div
              className="mb-4 flex justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, type: "spring" as const, stiffness: 100 }}
            >
              <div className="relative h-20 w-20 rounded-full overflow-hidden ring-4 ring-white/30 shadow-lg">
                <Image
                  src="https://maciejturek.com/assets/images/maciej.jpg"
                  alt="Maciej Turek"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
            >
              Grow Smarter,{" "}
              <span className="text-brand">Not Louder</span>
            </motion.h1>

            <motion.p
              className="mt-5 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
            >
              I help SaaS &amp; e-commerce companies slash acquisition costs, boost conversion, and build
              growth engines that compound — with data, not guesswork.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
            >
              <Button size="lg" className="bg-brand hover:bg-brand-dark text-white px-8 text-base">
                Book a Free Call <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-foreground px-8 text-base"
                style={{
                  background: "rgba(255,255,255,0.2)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                }}
              >
                View Results
              </Button>
            </motion.div>
          </div>

          {/* Dashboard hero piece */}
          <Dashboard />
        </section>

        {/* ===================== TRUSTED BY ===================== */}
        <section className="py-16 px-5">
          <motion.div
            className="mx-auto max-w-4xl text-center"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.p
              variants={fadeUp}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-8"
            >
              Trusted by leading companies
            </motion.p>
            <motion.div
              variants={stagger}
              className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-60"
            >
              {logos.map((logo) => (
                <motion.div key={logo} variants={fadeUp} className="relative h-8 w-24">
                  <Image
                    src={`https://maciejturek.com/assets/images/${logo}.jpeg`}
                    alt={logo}
                    fill
                    className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* ===================== VALUE PROPS ===================== */}
        <section className="py-20 px-5">
          <motion.div
            className="mx-auto max-w-5xl"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <Badge variant="secondary" className="mb-4 border border-white/30" style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
                <Zap className="h-3.5 w-3.5 mr-1.5 text-brand" /> Why Work With Me
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                A Growth Partner, Not a Vendor
              </h2>
            </motion.div>

            <motion.div variants={stagger} className="grid md:grid-cols-3 gap-5">
              {valueProps.map((v) => (
                <motion.div key={v.title} variants={fadeUp}>
                  <Card
                    className="h-full border-white/25 transition-transform duration-300 hover:-translate-y-1"
                    style={{
                      background: "rgba(255,255,255,0.18)",
                      backdropFilter: "blur(30px) saturate(180%)",
                      WebkitBackdropFilter: "blur(30px) saturate(180%)",
                    }}
                  >
                    <CardContent className="p-6">
                      <motion.div
                        className="mb-4 inline-flex items-center justify-center h-11 w-11 rounded-xl bg-brand/10"
                        whileHover={{ rotate: 5, scale: 1.05 }}
                        transition={{ type: "spring" as const, stiffness: 300 }}
                      >
                        <v.icon className="h-5 w-5 text-brand" />
                      </motion.div>
                      <h3 className="text-lg font-bold text-foreground mb-2">{v.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* ===================== WHAT I DELIVER ===================== */}
        <section className="py-20 px-5">
          <motion.div
            className="mx-auto max-w-3xl"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.div variants={fadeUp} className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                What I Deliver
              </h2>
              <p className="mt-3 text-muted-foreground">
                End-to-end growth expertise across every lever that matters.
              </p>
            </motion.div>

            <motion.div variants={stagger} className="grid sm:grid-cols-2 gap-4">
              {features.map((f) => (
                <motion.div
                  key={f.text}
                  variants={fadeUp}
                  className="flex items-center gap-3 rounded-xl border border-white/25 px-5 py-4 transition-colors hover:bg-white/10"
                  style={{
                    background: "rgba(255,255,255,0.12)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                  }}
                >
                  <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-brand/10 shrink-0">
                    <f.icon className="h-4 w-4 text-brand" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{f.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* ===================== RESULTS ===================== */}
        <section id="results" className="py-20 px-5">
          <motion.div
            className="mx-auto max-w-5xl"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <Badge variant="secondary" className="mb-4 border border-white/30" style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
                <BarChart3 className="h-3.5 w-3.5 mr-1.5 text-brand" /> Proven Results
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                Real Impact, Real Numbers
              </h2>
            </motion.div>

            <motion.div variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {results.map((r) => (
                <motion.div key={r.company} variants={fadeUp}>
                  <Card
                    className="border-white/25 overflow-hidden transition-transform duration-300 hover:-translate-y-1"
                    style={{
                      background: "rgba(255,255,255,0.18)",
                      backdropFilter: "blur(30px) saturate(180%)",
                      WebkitBackdropFilter: "blur(30px) saturate(180%)",
                    }}
                  >
                    <CardContent className="p-5 text-center">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                        {r.company}
                      </p>
                      <p className="text-3xl font-extrabold text-brand">{r.stat}</p>
                      <p className="text-xs text-muted-foreground mt-1 mb-4">{r.label}</p>
                      <div className="border-t border-white/20 pt-3">
                        <p className="text-xl font-bold text-foreground">{r.secondStat}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{r.secondLabel}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* ===================== PRICING ===================== */}
        <section id="services" className="py-20 px-5">
          <motion.div
            className="mx-auto max-w-5xl"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                Simple, Transparent Pricing
              </h2>
              <p className="mt-3 text-muted-foreground">
                Pick the engagement that fits your stage. Upgrade any time.
              </p>
            </motion.div>

            <motion.div variants={stagger} className="grid md:grid-cols-3 gap-5">
              {pricing.map((plan) => (
                <motion.div key={plan.name} variants={fadeUp}>
                  <Card
                    className={`h-full border-white/25 relative transition-transform duration-300 hover:-translate-y-1 ${
                      plan.featured ? "ring-2 ring-brand/40" : ""
                    }`}
                    style={{
                      background: plan.featured
                        ? "rgba(15,109,78,0.08)"
                        : "rgba(255,255,255,0.18)",
                      backdropFilter: "blur(30px) saturate(180%)",
                      WebkitBackdropFilter: "blur(30px) saturate(180%)",
                    }}
                  >
                    {plan.featured && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <Badge className="bg-brand text-white border-0 shadow-lg px-3">
                          <Star className="h-3 w-3 mr-1" /> Most Popular
                        </Badge>
                      </div>
                    )}
                    <CardContent className="p-6 flex flex-col h-full">
                      <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
                      <div className="mt-3 mb-1">
                        <span className="text-3xl font-extrabold text-foreground">{plan.price}</span>
                        <span className="text-sm text-muted-foreground ml-1">{plan.period}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-5">{plan.desc}</p>
                      <ul className="space-y-2.5 mb-6 flex-1">
                        {plan.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                            <Check className="h-4 w-4 text-brand shrink-0 mt-0.5" />
                            {f}
                          </li>
                        ))}
                      </ul>
                      <Button
                        className={`w-full ${
                          plan.featured
                            ? "bg-brand hover:bg-brand-dark text-white"
                            : "border-white/30 text-foreground"
                        }`}
                        variant={plan.featured ? "default" : "outline"}
                        style={
                          !plan.featured
                            ? {
                                background: "rgba(255,255,255,0.2)",
                                backdropFilter: "blur(12px)",
                                WebkitBackdropFilter: "blur(12px)",
                              }
                            : undefined
                        }
                      >
                        Get Started <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* ===================== TESTIMONIAL ===================== */}
        <section className="py-20 px-5">
          <motion.div
            className="mx-auto max-w-2xl"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <Card
                className="border-white/25"
                style={{
                  background: "rgba(255,255,255,0.18)",
                  backdropFilter: "blur(30px) saturate(180%)",
                  WebkitBackdropFilter: "blur(30px) saturate(180%)",
                }}
              >
                <CardContent className="p-8 text-center">
                  <MessageSquare className="h-8 w-8 text-brand/40 mx-auto mb-5" />
                  <blockquote className="text-lg sm:text-xl font-medium text-foreground leading-relaxed italic">
                    &ldquo;Maciej has a rare ability to combine strategic vision with hands-on execution.
                    He transformed our acquisition funnel and the results speak for themselves.&rdquo;
                  </blockquote>
                  <div className="mt-6 flex items-center justify-center gap-3">
                    <div className="relative h-12 w-12 rounded-full overflow-hidden ring-2 ring-white/30">
                      <Image
                        src="https://maciejturek.com/assets/images/JD_testimonial.jpeg"
                        alt="Jan Deruyck"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-bold text-foreground">Jan Deruyck</p>
                      <p className="text-xs text-muted-foreground">CEO, Guud</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </section>

        {/* ===================== FAQ ===================== */}
        <section className="py-20 px-5">
          <motion.div
            className="mx-auto max-w-2xl"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.div variants={fadeUp} className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
                Frequently Asked Questions
              </h2>
            </motion.div>

            <motion.div variants={fadeUp}>
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.map((faq, i) => (
                  <AccordionItem
                    key={i}
                    value={`faq-${i}`}
                    className="rounded-xl border border-white/25 px-5 overflow-hidden"
                    style={{
                      background: "rgba(255,255,255,0.15)",
                      backdropFilter: "blur(20px)",
                      WebkitBackdropFilter: "blur(20px)",
                    }}
                  >
                    <AccordionTrigger className="text-sm font-semibold text-foreground hover:no-underline py-4">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground pb-4">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </motion.div>
        </section>

        {/* ===================== CTA ===================== */}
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
                Ready to Grow?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                Let&apos;s discuss your growth challenges in a free 30-minute strategy call. No strings attached.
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
