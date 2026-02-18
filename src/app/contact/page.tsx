"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Linkedin,
  ArrowRight,
  Clock,
  MapPin,
  Send,
  MessageSquare,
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

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "maciej@turek.com",
    href: "mailto:maciej@turek.com",
    desc: "Best for detailed inquiries",
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: "+31 636 455 101",
    href: "https://wa.me/31636455101",
    desc: "Quick questions & scheduling",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "/in/maciejturek",
    href: "https://www.linkedin.com/in/maciejturek/",
    desc: "Connect & follow updates",
  },
];

export default function ContactPage() {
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
                <MessageSquare className="h-3.5 w-3.5 mr-1.5 text-brand" />
                Get in Touch
              </Badge>
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              Let&apos;s Talk{" "}
              <span className="text-brand">Growth</span>
            </motion.h1>

            <motion.p
              className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
            >
              Whether you&apos;re ready to start or just exploring — I&apos;m happy to chat.
              Book a free 30-minute strategy call or reach out directly.
            </motion.p>
          </div>
        </section>

        {/* Main content */}
        <section className="py-10 px-5">
          <motion.div
            className="mx-auto max-w-5xl"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            <div className="grid lg:grid-cols-[1fr_380px] gap-8">
              {/* Contact Form */}
              <motion.div variants={fadeUp}>
                <Card
                  className="border-white/25"
                  style={{
                    background: "rgba(255,255,255,0.18)",
                    backdropFilter: "blur(30px) saturate(180%)",
                    WebkitBackdropFilter: "blur(30px) saturate(180%)",
                  }}
                >
                  <CardContent className="p-7 sm:p-9">
                    <h2 className="text-xl font-extrabold text-foreground mb-6">
                      Send a Message
                    </h2>
                    <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-1.5">
                            Name
                          </label>
                          <input
                            type="text"
                            placeholder="Your name"
                            className="w-full rounded-xl border border-white/25 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-colors focus:border-brand/40 focus:ring-2 focus:ring-brand/10"
                            style={{
                              background: "rgba(255,255,255,0.1)",
                              backdropFilter: "blur(12px)",
                              WebkitBackdropFilter: "blur(12px)",
                            }}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-1.5">
                            Email
                          </label>
                          <input
                            type="email"
                            placeholder="you@company.com"
                            className="w-full rounded-xl border border-white/25 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-colors focus:border-brand/40 focus:ring-2 focus:ring-brand/10"
                            style={{
                              background: "rgba(255,255,255,0.1)",
                              backdropFilter: "blur(12px)",
                              WebkitBackdropFilter: "blur(12px)",
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                          Company
                        </label>
                        <input
                          type="text"
                          placeholder="Your company"
                          className="w-full rounded-xl border border-white/25 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-colors focus:border-brand/40 focus:ring-2 focus:ring-brand/10"
                          style={{
                            background: "rgba(255,255,255,0.1)",
                            backdropFilter: "blur(12px)",
                            WebkitBackdropFilter: "blur(12px)",
                          }}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                          What are you looking for?
                        </label>
                        <select
                          className="w-full rounded-xl border border-white/25 px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-brand/40 focus:ring-2 focus:ring-brand/10 appearance-none"
                          style={{
                            background: "rgba(255,255,255,0.1)",
                            backdropFilter: "blur(12px)",
                            WebkitBackdropFilter: "blur(12px)",
                          }}
                          defaultValue=""
                        >
                          <option value="" disabled>Select an option</option>
                          <option value="audit">Growth Audit (€1,490)</option>
                          <option value="funnel">Conversion Funnel Fix (€4,999 / 3mo)</option>
                          <option value="partnership">Growth Partnership (€1,999/mo)</option>
                          <option value="other">Something else</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                          Message
                        </label>
                        <textarea
                          rows={4}
                          placeholder="Tell me about your business and growth challenges..."
                          className="w-full rounded-xl border border-white/25 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-colors focus:border-brand/40 focus:ring-2 focus:ring-brand/10 resize-none"
                          style={{
                            background: "rgba(255,255,255,0.1)",
                            backdropFilter: "blur(12px)",
                            WebkitBackdropFilter: "blur(12px)",
                          }}
                        />
                      </div>
                      <Button className="bg-brand hover:bg-brand-dark text-white w-full sm:w-auto px-8">
                        <Send className="h-4 w-4 mr-2" /> Send Message
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Sidebar */}
              <motion.div variants={fadeUp} className="space-y-5">
                {/* Book a call card */}
                <Card
                  className="border-white/25 ring-2 ring-brand/30"
                  style={{
                    background: "rgba(15,109,78,0.06)",
                    backdropFilter: "blur(30px) saturate(180%)",
                    WebkitBackdropFilter: "blur(30px) saturate(180%)",
                  }}
                >
                  <CardContent className="p-6 text-center">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-brand/10 mx-auto mb-4">
                      <Clock className="h-6 w-6 text-brand" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2">
                      Free Strategy Call
                    </h3>
                    <p className="text-sm text-muted-foreground mb-5">
                      30 minutes, no strings attached. Let&apos;s discuss your growth challenges.
                    </p>
                    <Button className="bg-brand hover:bg-brand-dark text-white w-full">
                      Book a Call <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>

                {/* Contact methods */}
                {contactMethods.map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Card
                      className="border-white/25 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/20"
                      style={{
                        background: "rgba(255,255,255,0.18)",
                        backdropFilter: "blur(30px) saturate(180%)",
                        WebkitBackdropFilter: "blur(30px) saturate(180%)",
                      }}
                    >
                      <CardContent className="p-5 flex items-center gap-4">
                        <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-brand/10 shrink-0">
                          <c.icon className="h-5 w-5 text-brand" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-foreground">{c.value}</p>
                          <p className="text-xs text-muted-foreground">{c.desc}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground/40 ml-auto shrink-0" />
                      </CardContent>
                    </Card>
                  </a>
                ))}

                {/* Location */}
                <div className="flex items-center gap-2 text-xs text-muted-foreground justify-center pt-2">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Based in Amsterdam, Netherlands — working globally</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
}
