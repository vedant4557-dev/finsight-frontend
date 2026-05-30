import { Hero } from "@/components/Hero";
import { StickyFooterCTA } from "@/components/StickyFooterCTA";
import Link from "next/link";
import { STEPS, TESTIMONIALS } from "@/lib/dummy-data";

export default function HomePage() {
  return (
    <>
      <nav className="fixed top-0 inset-x-0 z-20 border-b border-border/50 bg-bg/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <span className="font-display text-lg text-text-primary">FinSight</span>
          <Link href="/upload">
            <button className="text-sm bg-amber text-bg font-semibold px-4 py-2 rounded-lg hover:bg-amber/90 transition-colors">
              Check my loan
            </button>
          </Link>
        </div>
      </nav>

      <main className="pb-24">
        <Hero />

        {/* Before / After — real example */}
        <section className="max-w-4xl mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <p className="text-xs text-amber uppercase tracking-wider font-mono mb-3">Real example</p>
            <h2 className="font-display text-3xl md:text-4xl text-text-primary">
              What we found in a ₹60L loan
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Before */}
            <div className="bg-danger/5 border border-danger/20 rounded-2xl p-6">
              <p className="text-xs text-danger uppercase tracking-wider font-mono mb-4">Without FinSight</p>
              <div className="space-y-3">
                {[
                  { clause: "Signed with floating rate + no cap", cost: "+₹4,300/mo risk" },
                  { clause: "3-year prepayment lock-in", cost: "₹1.2L trapped" },
                  { clause: "Non-refundable processing fee", cost: "₹18K lost" },
                ].map((item) => (
                  <div key={item.clause} className="flex items-start gap-2.5">
                    <span className="text-danger mt-0.5 text-sm">✕</span>
                    <div>
                      <p className="text-sm text-text-secondary">{item.clause}</p>
                      <p className="text-xs text-danger font-mono">{item.cost}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-danger/20">
                <p className="text-sm text-danger font-mono">Total extra cost: ₹6.8L over tenure</p>
              </div>
            </div>

            {/* After */}
            <div className="bg-success/5 border border-success/20 rounded-2xl p-6">
              <p className="text-xs text-success uppercase tracking-wider font-mono mb-4">With FinSight</p>
              <div className="space-y-3">
                {[
                  { clause: "Rate cap at 10.5% negotiated in", saving: "Saves ₹4.1L" },
                  { clause: "Prepayment penalty removed", saving: "Saves ₹1.2L" },
                  { clause: "Fee refund clause added", saving: "Saves ₹18K" },
                ].map((item) => (
                  <div key={item.clause} className="flex items-start gap-2.5">
                    <span className="text-success mt-0.5 text-sm">✓</span>
                    <div>
                      <p className="text-sm text-text-secondary">{item.clause}</p>
                      <p className="text-xs text-success font-mono">{item.saving}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-success/20">
                <p className="text-sm text-success font-mono">Total saved: ₹5.3L over tenure</p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="max-w-4xl mx-auto px-4 py-16 border-t border-border">
          <div className="text-center mb-12">
            <p className="text-xs text-amber uppercase tracking-wider font-mono mb-3">How it works</p>
            <h2 className="font-display text-3xl text-text-primary">3 steps. Under 60 seconds.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {STEPS.map((step, i) => (
              <div key={step.number} className="relative">
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-full w-full h-px bg-border z-10 translate-x-[-50%]" />
                )}
                <div className="bg-surface border border-border rounded-xl p-6">
                  <span className="text-xs font-mono text-amber">{step.number}</span>
                  <h3 className="font-medium text-text-primary mt-2 mb-1">{step.title}</h3>
                  <p className="text-sm text-text-secondary">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="max-w-4xl mx-auto px-4 py-16 border-t border-border">
          <div className="text-center mb-12">
            <p className="text-xs text-amber uppercase tracking-wider font-mono mb-3">Results</p>
            <h2 className="font-display text-3xl text-text-primary">What borrowers found</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-surface border border-border rounded-xl p-5 card-hover">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full bg-amber/10 border border-amber/20 flex items-center justify-center text-xs font-semibold text-amber">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{t.name}</p>
                    <p className="text-xs text-text-secondary">{t.role}</p>
                  </div>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed mb-3">&ldquo;{t.text}&rdquo;</p>
                <span className="text-xs font-mono text-success">{t.saving}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="max-w-2xl mx-auto px-4 py-16 text-center">
          <h2 className="font-display text-4xl text-text-primary mb-4">
            Your loan is waiting to be audited
          </h2>
          <p className="text-text-secondary mb-8">
            Free analysis. No account needed. Takes 60 seconds.
          </p>
          <Link href="/upload">
            <button className="bg-amber text-bg font-semibold px-8 py-4 rounded-xl hover:bg-amber/90 active:scale-[0.98] transition-all text-base">
              Upload your document — it&apos;s free
            </button>
          </Link>
        </section>
      </main>

      <StickyFooterCTA />
    </>
  );
}
