"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronLeft, MessageSquare, TrendingDown, AlertOctagon } from "lucide-react";
import { ResultCard } from "@/components/ResultCard";
import { RiskCard } from "@/components/RiskCard";
import { PaywallModal } from "@/components/PaywallModal";
import { ShareFeature } from "@/components/ShareFeature";
import { ANALYSIS_RESULT } from "@/lib/dummy-data";

export default function ResultsPage() {
  const [paywallOpen, setPaywallOpen] = useState(false);
  const data = ANALYSIS_RESULT;

  return (
    <>
      <div className="min-h-screen bg-bg pb-24">
        {/* Nav */}
        <nav className="border-b border-border sticky top-0 bg-bg/90 backdrop-blur-md z-20">
          <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
            <Link
              href="/upload"
              className="flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors text-sm"
            >
              <ChevronLeft className="w-4 h-4" />
              New document
            </Link>
            <span className="font-display text-text-primary">FinSight</span>
            <ShareFeature
              exposure={data.totalExposure}
              score={data.healthScore}
              documentName={data.documentName}
            />
          </div>
        </nav>

        <main className="max-w-2xl mx-auto px-4 py-8 space-y-6">
          {/* Document name */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-sm text-text-secondary"
          >
            <span className="font-mono text-xs bg-surface border border-border px-2 py-0.5 rounded">
              PDF
            </span>
            <span className="truncate">{data.documentName}</span>
          </motion.div>

          {/* Health Score Card */}
          <ResultCard
            score={data.healthScore}
            verdict={data.verdict}
            verdictSubtext={data.verdictSubtext}
            totalExposure={data.totalExposure}
            confidence={data.confidence}
          />

          {/* Risk Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <AlertOctagon className="w-4 h-4 text-danger" />
              <h2 className="text-sm font-medium text-text-primary uppercase tracking-wide">
                Hidden traps detected
              </h2>
              <span className="text-xs font-mono bg-danger/10 text-danger border border-danger/20 px-1.5 py-0.5 rounded">
                {data.risks.length} found
              </span>
            </div>

            <div className="space-y-3">
              {data.risks.map((risk, i) => (
                <RiskCard
                  key={risk.id}
                  title={risk.title}
                  impact={risk.impact}
                  severity={risk.severity}
                  explanation={risk.explanation}
                  pageRef={risk.pageRef}
                  index={i}
                />
              ))}
            </div>
          </div>

          {/* Recommendation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-amber/5 border border-amber/20 rounded-xl p-6"
          >
            <div className="flex items-center gap-2 mb-3">
              <TrendingDown className="w-4 h-4 text-amber" />
              <span className="text-xs text-amber uppercase tracking-wider font-mono">
                Our recommendation
              </span>
            </div>
            <h3 className="font-display text-xl text-text-primary mb-2">
              {data.recommendation.title}
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              {data.recommendation.explanation}
            </p>
            <span className="text-sm font-mono text-success">{data.recommendation.impact}</span>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="space-y-3"
          >
            {/* Primary — triggers paywall */}
            <button
              onClick={() => setPaywallOpen(true)}
              className="w-full flex items-center justify-center gap-2 bg-amber text-bg font-semibold py-4 rounded-xl hover:bg-amber/90 active:scale-[0.98] transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              Negotiate this for me
            </button>

            {/* Secondary */}
            <button
              onClick={() => setPaywallOpen(true)}
              className="w-full flex items-center justify-center gap-2 bg-surface border border-border text-text-secondary py-4 rounded-xl hover:border-amber/30 hover:text-text-primary transition-all text-sm"
            >
              See worst-case cost
            </button>
          </motion.div>

          {/* Chat with document */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="border border-border rounded-xl overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-border flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-text-secondary" />
              <span className="text-sm text-text-secondary">Ask anything about this document</span>
            </div>
            <div className="p-4 space-y-2">
              {[
                "What happens if I miss a payment?",
                "Can I prepay in year 2?",
                "Compare with SBI home loan",
                "Explain the cross-default clause",
              ].map((q) => (
                <button
                  key={q}
                  onClick={() => setPaywallOpen(true)}
                  className="w-full text-left text-sm text-text-secondary hover:text-text-primary bg-surface hover:bg-border border border-border rounded-lg px-3.5 py-2.5 transition-all"
                >
                  {q} ↗
                </button>
              ))}
            </div>
          </motion.div>
        </main>
      </div>

      <PaywallModal isOpen={paywallOpen} onClose={() => setPaywallOpen(false)} />
    </>
  );
}
