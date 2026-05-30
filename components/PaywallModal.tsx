"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Lock, MessageSquare, Mail, CheckCircle2 } from "lucide-react";

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INCLUDES = [
  "Exact clause to add/remove",
  "Word-for-word negotiation script",
  "Email template to bank",
  "WhatsApp message copy",
  "Market comparison data",
];

export function PaywallModal({ isOpen, onClose }: PaywallModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-bg/80 backdrop-blur-sm z-40"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-x-4 bottom-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-md z-50"
          >
            <div className="bg-surface border border-border rounded-2xl overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-border">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-amber" />
                  <span className="font-medium text-text-primary">Get your negotiation script</span>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg hover:bg-border flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4 text-text-secondary" />
                </button>
              </div>

              {/* Preview — blurred */}
              <div className="relative m-5 rounded-xl overflow-hidden border border-border">
                <div className="p-4 blur-sm select-none pointer-events-none">
                  <p className="text-xs text-amber font-mono mb-2">NEGOTIATION SCRIPT</p>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    &quot;I&apos;d like to proceed, but I need two changes: (1) rate cap at 10.5% regardless
                    of RBI movement, and (2) prepayment lock-in reduced from 3 years...&quot;
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    <MessageSquare className="w-4 h-4 text-amber" />
                    <span className="text-xs text-text-secondary">WhatsApp template included</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1.5">
                    <Mail className="w-4 h-4 text-amber" />
                    <span className="text-xs text-text-secondary">Email template included</span>
                  </div>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-bg/60">
                  <div className="text-center">
                    <Lock className="w-5 h-5 text-amber mx-auto mb-1" />
                    <p className="text-sm text-amber font-medium">Unlock to view</p>
                  </div>
                </div>
              </div>

              {/* What's included */}
              <div className="px-5 pb-2">
                <p className="text-xs text-text-secondary uppercase tracking-wider font-mono mb-3">
                  What&apos;s included
                </p>
                <div className="space-y-2">
                  {INCLUDES.map((item) => (
                    <div key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
                      <span className="text-sm text-text-secondary">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing + CTA */}
              <div className="p-5 mt-2">
                <div className="flex items-baseline justify-between mb-4">
                  <div>
                    <span className="text-3xl font-display text-text-primary">₹499</span>
                    <span className="text-text-secondary text-sm">/month</span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-text-secondary">or ₹3,999/year</p>
                    <p className="text-xs text-success">Save ₹989</p>
                  </div>
                </div>

                <button className="w-full bg-amber text-bg font-semibold py-3.5 rounded-xl hover:bg-amber/90 active:scale-[0.98] transition-all text-sm">
                  Unlock Now — ₹499/month
                </button>

                <p className="text-center text-xs text-text-secondary mt-3">
                  Unlimited documents · Cancel anytime
                </p>

                <div className="mt-3 p-3 bg-success/5 border border-success/20 rounded-lg text-center">
                  <p className="text-xs text-success">
                    Average user saves ₹3.2L — pays for itself 53× over
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
