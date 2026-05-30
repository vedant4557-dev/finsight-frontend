import { UploadBox } from "@/components/UploadBox";
import Link from "next/link";
import { ChevronLeft, Shield } from "lucide-react";

export default function UploadPage() {
  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <nav className="border-b border-border">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors text-sm">
            <ChevronLeft className="w-4 h-4" />
            Back
          </Link>
          <span className="text-border">·</span>
          <span className="font-display text-text-primary">FinSight</span>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="w-full max-w-xl">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl text-text-primary mb-2">
              Upload your loan document
            </h1>
            <p className="text-text-secondary text-sm">
              PDF from your bank, NBFC, or housing finance company
            </p>
          </div>

          <UploadBox />

          {/* What we check */}
          <div className="mt-10">
            <p className="text-xs text-text-secondary uppercase tracking-wider font-mono mb-4 text-center">
              We check 47 risk signals
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                "Interest rate vs RBI norms",
                "Prepayment penalties",
                "Rate cap clauses",
                "Hidden fees",
                "Cross-default clauses",
                "Lock-in periods",
                "Unilateral rate changes",
                "Non-standard terms",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 bg-surface border border-border rounded-lg px-3 py-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber flex-shrink-0" />
                  <span className="text-xs text-text-secondary">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy footer */}
          <div className="flex items-center justify-center gap-2 mt-8 text-text-secondary text-xs">
            <Shield className="w-3.5 h-3.5" />
            <span>Encrypted upload · Auto-deleted in 24h · Never used for training</span>
          </div>
        </div>
      </main>
    </div>
  );
}
