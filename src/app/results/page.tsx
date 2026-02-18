"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  BarChart3,
  TrendingDown,
  TrendingUp,
  ArrowRight,
  Quote,
  Sparkles,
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

const caseStudies = [
  {
    company: "bunq",
    logo: "bunq.jpeg",
    industry: "Fintech / Neobank",
    challenge:
      "High customer acquisition costs and rising churn were eroding unit economics as bunq scaled across European markets.",
    approach:
      "Conducted a full-funnel audit, redesigned the onboarding flow, implemented targeted retention triggers, and optimized paid acquisition channels.",
    metrics: [
      { label: "Customer Acquisition Cost", value: "-18%", direction: "down" as const },
      { label: "Churn Rate", value: "-15%", direction: "down" as const },
    ],
    quote: null,
  },
  {
    company: "Dyme",
    logo: "bitvavo.jpeg",
    industry: "Personal Finance App",
    challenge:
      "Dyme needed to accelerate user growth and improve return on ad spend to hit aggressive Series A targets.",
    approach:
      "Redesigned the referral loop, launched an experiment pipeline for paid channels, and optimized app store presence for organic growth.",
    metrics: [
      { label: "User Growth", value: "+15%", direction: "up" as const },
      { label: "Return on Ad Spend", value: "+8%", direction: "up" as const },
    ],
    quote: null,
  },
  {
    company: "Awesome Maps",
    logo: "findhotel.jpeg",
    industry: "E-commerce / DTC",
    challenge:
      "Customer acquisition costs were climbing while revenue plateaued. Needed to do more with less.",
    approach:
      "Overhauled the conversion funnel, introduced upsell mechanics, improved email retention sequences, and restructured paid campaigns for efficiency.",
    metrics: [
      { label: "Customer Acquisition Cost", value: "-28%", direction: "down" as const },
      { label: "Revenue", value: "+45%", direction: "up" as const },
    ],
    quote: null,
  },
  {
    company: "Guud",
    logo: "guudwoman_logo.jpeg",
    industry: "Sustainable E-commerce",
    challenge:
      "Low conversion rates and high cart abandonment were leaving revenue on the table despite strong organic traffic.",
    approach:
      "Redesigned the purchase flow, introduced social proof elements, optimized checkout for mobile, and ran a series of pricing experiments.",
    metrics: [
      { label: "Conversion Rate", value: "+12%", direction: "up" as const },
      { label: "Cart Abandonment", value: "-8%", direction: "down" as const },
    ],
    quote: {
      text: "Maciej has a rare ability to combine strategic vision with hands-on execution. He transformed our acquisition funnel and the results speak for themselves.",
      author: "Jan Deruyck",
      role: "CEO, Guud",
      image: "JD_testimonial.jpeg",
    },
  },
];

export default function ResultsPage() {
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
                <BarChart3 className="h-3.5 w-3.5 mr-1.5 text-brand" />
                Case Studies
              </Badge>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              Real Results,{" "}
              <span className="text-brand">Real Impact</span>
            </motion.h1>

            <motion.p
              className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
            >
              Every engagement is different, but the outcomes are consistent — lower costs,
              higher conversion, and compounding growth.
            </motion.p>
          </div>
        </section>

        {/* Case Studies */}
        <section className="py-10 px-5">
          <motion.div
            className="mx-auto max-w-4xl space-y-10"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            {caseStudies.map((cs) => (
              <motion.div key={cs.company} variants={fadeUp}>
                <Card
                  className="border-white/25 overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,0.18)",
                    backdropFilter: "blur(30px) saturate(180%)",
                    WebkitBackdropFilter: "blur(30px) saturate(180%)",
                  }}
                >
                  <CardContent className="p-7 sm:p-9">
                    {/* Header */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="relative h-12 w-12 rounded-xl overflow-hidden ring-2 ring-white/30 shrink-0">
                        <Image
                          src={`https://maciejturek.com/assets/images/${cs.logo}`}
                          alt={cs.company}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h2 className="text-xl font-extrabold text-foreground">{cs.company}</h2>
                        <p className="text-xs text-muted-foreground">{cs.industry}</p>
                      </div>
                    </div>

                    {/* Challenge & Approach */}
                    <div className="grid sm:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                          The Challenge
                        </h3>
                        <p className="text-sm text-foreground leading-relaxed">{cs.challenge}</p>
                      </div>
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                          The Approach
                        </h3>
                        <p className="text-sm text-foreground leading-relaxed">{cs.approach}</p>
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {cs.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-white/20 p-4 text-center"
                          style={{ background: "rgba(255,255,255,0.08)" }}
                        >
                          <div className="flex items-center justify-center gap-2 mb-1">
                            {m.direction === "down" ? (
                              <TrendingDown className="h-4 w-4 text-green-600" />
                            ) : (
                              <TrendingUp className="h-4 w-4 text-blue-600" />
                            )}
                            <span className="text-2xl sm:text-3xl font-extrabold text-brand">
                              {m.value}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground">{m.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Quote (if exists) */}
                    {cs.quote && (
                      <div
                        className="rounded-xl border border-white/20 p-5 flex gap-4"
                        style={{ background: "rgba(255,255,255,0.06)" }}
                      >
                        <Quote className="h-5 w-5 text-brand/30 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm italic text-foreground leading-relaxed mb-3">
                            &ldquo;{cs.quote.text}&rdquo;
                          </p>
                          <div className="flex items-center gap-3">
                            <div className="relative h-8 w-8 rounded-full overflow-hidden ring-2 ring-white/30">
                              <Image
                                src={`https://maciejturek.com/assets/images/${cs.quote.image}`}
                                alt={cs.quote.author}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-foreground">{cs.quote.author}</p>
                              <p className="text-[11px] text-muted-foreground">{cs.quote.role}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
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
              <Sparkles className="h-8 w-8 text-brand/40 mx-auto mb-4" />
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground mb-4">
                Want Results Like These?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                Every one of these started with a conversation. Let&apos;s have yours.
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
