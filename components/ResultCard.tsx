"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";
import { getScoreColor } from "@/lib/utils";

interface ResultCardProps {
  score: number;
  verdict: string;
  verdictSubtext: string;
  totalExposure: string;
  confidence: number;
}

function AnimatedNumber({ target }: { target: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(0, target, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(v) { setDisplay(Math.round(v)); },
    });
    return controls.stop;
  }, [target]);

  return <span>{display}</span>;
}

const VERDICT_CONFIG: Record<string, { emoji: string; color: string; bg: string }> = {
  SAFE:      { emoji: "✓",  color: "#22C55E", bg: "rgba(34,197,94,0.1)" },
  CAUTION:   { emoji: "!",  color: "#F5A623", bg: "rgba(245,166,35,0.1)" },
  NEGOTIATE: { emoji: "⚠", color: "#F5A623", bg: "rgba(245,166,35,0.1)" },
  AVOID:     { emoji: "✕",  color: "#E8454A", bg: "rgba(232,69,74,0.1)" },
};

export function ResultCard({ score, verdict, verdictSubtext, totalExposure, confidence }: ResultCardProps) {
  const scoreColor = getScoreColor(score);
  const cfg = VERDICT_CONFIG[verdict] ?? VERDICT_CONFIG["CAUTION"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-surface border border-border rounded-2xl overflow-hidden"
    >
      {/* Top section — score + verdict */}
      <div className="p-6 md:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {/* Score */}
          <div className="flex items-end gap-3">
            <div>
              <p className="text-xs text-text-secondary uppercase tracking-wider font-mono mb-1">
                Financial Health Score
              </p>
              <div className="flex items-end gap-1.5">
                <span
                  className="text-6xl font-display leading-none"
                  style={{ color: scoreColor }}
                >
                  <AnimatedNumber target={score} />
                </span>
                <span className="text-2xl text-text-secondary mb-1">/100</span>
              </div>
            </div>
          </div>

          {/* Verdict */}
          <div className="text-left sm:text-right">
            <p className="text-xs text-text-secondary uppercase tracking-wider font-mono mb-1">
              Verdict
            </p>
            <div className="flex sm:justify-end items-center gap-2">
              <span
                className="text-3xl font-display"
                style={{ color: cfg.color }}
              >
                {verdict}
              </span>
            </div>
            <p className="text-sm text-text-secondary mt-1 max-w-xs">{verdictSubtext}</p>
          </div>
        </div>

        {/* Score bar */}
        <div className="mt-6">
          <div className="flex justify-between text-xs text-text-secondary font-mono mb-2">
            <span>High risk</span>
            <span>Safe</span>
          </div>
          <div className="h-3 bg-border rounded-full overflow-hidden relative">
            {/* Background gradient */}
            <div
              className="absolute inset-0 rounded-full opacity-30"
              style={{
                background: "linear-gradient(to right, #E8454A 0%, #F5A623 50%, #22C55E 100%)",
              }}
            />
            {/* Score indicator */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${score}%` }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="absolute top-0 left-0 h-full rounded-full"
              style={{ background: scoreColor, boxShadow: `0 0 12px ${scoreColor}60` }}
            />
          </div>

          {/* Scale labels */}
          <div className="flex justify-between text-xs text-border font-mono mt-1">
            <span>0</span>
            <span>25</span>
            <span>50</span>
            <span>75</span>
            <span>100</span>
          </div>
        </div>
      </div>

      {/* Bottom bar — key stats */}
      <div className="grid grid-cols-3 divide-x divide-border border-t border-border">
        <div className="px-4 py-3 text-center">
          <p className="text-xs text-text-secondary mb-0.5">Total exposure</p>
          <p className="text-base font-mono font-semibold text-danger">{totalExposure}</p>
        </div>
        <div className="px-4 py-3 text-center">
          <p className="text-xs text-text-secondary mb-0.5">Risks found</p>
          <p className="text-base font-mono font-semibold text-text-primary">3</p>
        </div>
        <div className="px-4 py-3 text-center">
          <p className="text-xs text-text-secondary mb-0.5">Confidence</p>
          <p className="text-base font-mono font-semibold text-amber">{confidence}%</p>
        </div>
      </div>
    </motion.div>
  );
}
