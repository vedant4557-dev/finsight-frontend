"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Share2, MessageCircle, Copy, Check, X } from "lucide-react";
import { useState } from "react";

interface ShareFeatureProps {
  exposure: string;
  documentName?: string;
  score: number;
}

export function ShareFeature({ exposure, score }: ShareFeatureProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareText = `This loan could cost me ${exposure} extra 😳 Found hidden clauses in my home loan agreement. Check yours free at finsight.ai`;
  const waUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const copyLink = () => {
    navigator.clipboard.writeText("https://finsight.ai");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary border border-border hover:border-amber/30 px-4 py-2.5 rounded-xl transition-all"
      >
        <Share2 className="w-4 h-4" />
        <span>Share my risk report</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-bg/80 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed inset-x-4 bottom-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-sm z-50"
            >
              <div className="bg-surface border border-border rounded-2xl overflow-hidden">
                <div className="flex items-center justify-between p-5 border-b border-border">
                  <span className="font-medium text-text-primary">Share risk report</span>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-8 h-8 rounded-lg hover:bg-border flex items-center justify-center"
                  >
                    <X className="w-4 h-4 text-text-secondary" />
                  </button>
                </div>

                {/* Preview card */}
                <div className="m-5 bg-bg border border-border rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-amber">FINSIGHT AI</span>
                    <span className="text-xs text-text-secondary font-mono">Risk Report</span>
                  </div>
                  <p className="text-2xl font-display text-danger mb-1">{exposure}</p>
                  <p className="text-sm text-text-secondary">potential loss detected</p>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-border rounded-full overflow-hidden">
                      <div
                        className="h-full bg-danger rounded-full"
                        style={{ width: `${score}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-danger">{score}/100</span>
                  </div>
                  <p className="text-xs text-text-secondary mt-3">
                    3 hidden clauses found · Check yours free
                  </p>
                </div>

                {/* Share message */}
                <div className="mx-5 mb-4 p-3 bg-bg border border-border rounded-lg">
                  <p className="text-sm text-text-secondary leading-relaxed">{shareText}</p>
                </div>

                {/* Actions */}
                <div className="px-5 pb-5 grid grid-cols-2 gap-3">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-success/10 border border-success/20 text-success text-sm font-medium py-3 rounded-xl hover:bg-success/15 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>

                  <button
                    onClick={copyLink}
                    className="flex items-center justify-center gap-2 bg-surface border border-border text-text-secondary text-sm font-medium py-3 rounded-xl hover:border-amber/30 hover:text-text-primary transition-all"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-success" />
                        <span className="text-success">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy link
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
