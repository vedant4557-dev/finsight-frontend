"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function StickyFooterCTA() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [300, 500], [0, 1]);
  const y = useTransform(scrollY, [300, 500], [10, 0]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="fixed bottom-0 inset-x-0 z-30 pointer-events-none"
    >
      <div className="bg-bg/95 backdrop-blur-md border-t border-border px-4 py-4 pointer-events-auto">
        <div className="max-w-lg mx-auto flex items-center justify-between gap-4">
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-text-primary">Ready to protect your ₹?</p>
            <p className="text-xs text-text-secondary">Free analysis · No account needed</p>
          </div>
          <Link href="/upload" className="flex-1 sm:flex-none">
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-amber text-bg font-semibold text-sm px-6 py-3 rounded-xl hover:bg-amber/90 active:scale-[0.98] transition-all">
              <span>Check my loan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
