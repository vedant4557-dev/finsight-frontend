"use client";

import { motion } from "framer-motion";
import { AlertTriangle, AlertCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface RiskCardProps {
  title: string;
  impact: string;
  severity: "HIGH" | "MEDIUM" | "LOW";
  explanation: string;
  pageRef?: string;
  index: number;
}

export function RiskCard({ title, impact, severity, explanation, pageRef, index }: RiskCardProps) {
  const [expanded, setExpanded] = useState(index === 0);

  const isHigh = severity === "HIGH";
  const isMed = severity === "MEDIUM";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.4 }}
      className={cn(
        "bg-surface border rounded-xl overflow-hidden transition-all duration-200 card-hover",
        isHigh ? "border-danger/30 card-danger-hover" : "border-amber/20 card-hover"
      )}
    >
      <button
        className="w-full text-left p-5"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div
              className={cn(
                "mt-0.5 w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                isHigh ? "bg-danger/10" : "bg-amber/10"
              )}
            >
              {isHigh ? (
                <AlertTriangle className="w-4 h-4 text-danger" />
              ) : (
                <AlertCircle className="w-4 h-4 text-amber" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-medium text-text-primary text-sm leading-snug pr-2">{title}</p>
              {pageRef && (
                <p className="text-xs text-text-secondary mt-0.5 font-mono">{pageRef}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <span
              className={cn(
                "text-sm font-mono font-semibold",
                isHigh ? "text-danger" : "text-amber"
              )}
            >
              {impact}
            </span>
            <span
              className={cn(
                "text-xs px-1.5 py-0.5 rounded font-medium border",
                isHigh
                  ? "bg-danger/10 text-danger border-danger/20"
                  : isMed
                  ? "bg-amber/10 text-amber border-amber/20"
                  : "bg-surface text-text-secondary border-border"
              )}
            >
              {severity}
            </span>
            {expanded ? (
              <ChevronUp className="w-4 h-4 text-text-secondary" />
            ) : (
              <ChevronDown className="w-4 h-4 text-text-secondary" />
            )}
          </div>
        </div>
      </button>

      <motion.div
        initial={false}
        animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="overflow-hidden"
      >
        <div className="px-5 pb-5 pt-0">
          <div
            className={cn(
              "h-px mb-4",
              isHigh ? "bg-danger/10" : "bg-amber/10"
            )}
          />
          <p className="text-sm text-text-secondary leading-relaxed">{explanation}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
