"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Shield, TrendingDown, Users } from "lucide-react";

const TRUST_SIGNALS = [
  { icon: Users,        text: "500+ borrowers" },
  { icon: TrendingDown, text: "Avg savings ₹3.2L" },
  { icon: Shield,       text: "Bank-grade secure" },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20 pb-16 overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 bg-grid-dark bg-grid opacity-100"
        style={{ backgroundSize: "40px 40px" }}
      />

      {/* Amber glow at top */}
      <div className="absolute inset-x-0 top-0 h-96 bg-amber-glow pointer-events-none" />

      {/* Danger glow — subtle, creates unease */}
      <div
        className="absolute left-1/2 top-1/3 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(232,69,74,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Pre-headline badge */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-surface border border-border rounded-full px-4 py-1.5 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-amber animate-pulse-slow" />
          <span className="text-xs font-mono text-text-secondary tracking-wider uppercase">
            AI-powered loan audit
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl md:text-7xl text-text-primary leading-tight mb-4"
        >
          Don&apos;t lose{" "}
          <span className="text-danger relative">
            ₹5–10L
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="absolute inset-x-0 bottom-0 h-[3px] bg-danger origin-left"
            />
          </span>
          <br />
          on your home loan
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          We find the hidden clauses banks don&apos;t explain.
          <br className="hidden md:block" />
          Most borrowers lose ₹3–8L to clauses buried on page 4.
        </motion.p>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <Link href="/upload">
            <button className="group flex items-center gap-3 bg-amber text-bg font-semibold text-base px-8 py-4 rounded-xl hover:bg-amber/90 active:scale-[0.98] transition-all duration-150 w-full sm:w-auto">
              <span>Upload your loan document</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <Link href="/results">
            <button className="text-text-secondary text-sm underline underline-offset-4 hover:text-text-primary transition-colors">
              See a sample report
            </button>
          </Link>
        </motion.div>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-6"
        >
          {TRUST_SIGNALS.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-text-secondary text-sm">
              <Icon className="w-4 h-4 text-amber" />
              <span>{text}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Floating loan document preview */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="relative z-10 mt-20 max-w-md mx-auto w-full"
      >
        <div className="bg-surface border border-border rounded-2xl p-5">
          {/* Doc header */}
          <div className="flex items-center gap-3 mb-4 pb-4 border-b border-border">
            <div className="w-10 h-10 rounded-lg bg-danger/10 border border-danger/20 flex items-center justify-center">
              <span className="text-danger text-xs font-mono font-medium">PDF</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-text-primary truncate">
                HDFC_HomeLoan_Agreement.pdf
              </div>
              <div className="text-xs text-text-secondary">Uploaded just now</div>
            </div>
            <span className="text-xs text-danger font-mono bg-danger/10 px-2 py-1 rounded-md border border-danger/20">
              3 traps found
            </span>
          </div>

          {/* Mini risk preview */}
          {[
            { label: "Prepayment lock-in", impact: "₹1.2L", level: "HIGH" },
            { label: "No rate cap clause", impact: "₹4.3K/mo", level: "HIGH" },
            { label: "Non-refundable fee", impact: "₹18K", level: "MED" },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between py-2">
              <div className="flex items-center gap-2">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    item.level === "HIGH" ? "bg-danger" : "bg-amber"
                  }`}
                />
                <span className="text-sm text-text-secondary">{item.label}</span>
              </div>
              <span
                className={`text-sm font-mono font-medium ${
                  item.level === "HIGH" ? "text-danger" : "text-amber"
                }`}
              >
                {item.impact}
              </span>
            </div>
          ))}

          <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
            <span className="text-xs text-text-secondary">Financial Health Score</span>
            <div className="flex items-center gap-2">
              <div className="w-16 h-1.5 bg-border rounded-full overflow-hidden">
                <div className="h-full w-[34%] bg-danger rounded-full" />
              </div>
              <span className="text-sm font-mono font-medium text-danger">34/100</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
