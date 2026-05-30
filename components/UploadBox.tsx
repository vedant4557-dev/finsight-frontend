"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Upload, FileText, Loader2, CheckCircle2, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

type UploadState = "idle" | "uploading" | "processing" | "done";

const PROCESSING_STAGES = [
  "Reading document structure...",
  "Extracting clause language...",
  "Checking interest rate vs RBI norms...",
  "Scanning for hidden penalties...",
  "Detecting non-standard terms...",
  "Computing financial impact...",
  "Generating your decision report...",
];

export function UploadBox() {
  const router = useRouter();
  const [state, setState] = useState<UploadState>("idle");
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);

  const simulateUpload = useCallback((selectedFile: File) => {
    setFile(selectedFile);
    setState("uploading");
    setProgress(0);

    // Simulate upload progress
    const uploadInterval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(uploadInterval);
          setState("processing");
          simulateProcessing();
          return 100;
        }
        return p + Math.random() * 15 + 5;
      });
    }, 150);
  }, []);

  const simulateProcessing = () => {
    let stage = 0;
    const stageInterval = setInterval(() => {
      if (stage >= PROCESSING_STAGES.length - 1) {
        clearInterval(stageInterval);
        setTimeout(() => {
          setState("done");
          setTimeout(() => router.push("/results"), 800);
        }, 600);
        return;
      }
      stage++;
      setStageIndex(stage);
    }, 700);
  };

  const handleFile = useCallback(
    (selectedFile: File) => {
      if (!selectedFile.type.includes("pdf")) return;
      simulateUpload(selectedFile);
    },
    [simulateUpload]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const f = e.dataTransfer.files[0];
      if (f) handleFile(f);
    },
    [handleFile]
  );

  return (
    <div className="w-full max-w-xl mx-auto">
      <AnimatePresence mode="wait">
        {state === "idle" && (
          <motion.div
            key="idle"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <label
              className={cn(
                "block border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-200",
                isDragging
                  ? "border-amber bg-amber/5"
                  : "border-border hover:border-amber/40 hover:bg-surface"
              )}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={onDrop}
            >
              <input
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
              />

              <motion.div
                animate={isDragging ? { scale: 1.05 } : { scale: 1 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-amber/10 border border-amber/20 flex items-center justify-center">
                  <Upload className="w-7 h-7 text-amber" />
                </div>

                <div>
                  <p className="text-lg font-medium text-text-primary mb-1">
                    {isDragging ? "Drop it here" : "Upload your loan document"}
                  </p>
                  <p className="text-sm text-text-secondary">
                    PDF only · Home loan, personal loan, NBFC documents
                  </p>
                </div>

                <div className="bg-amber/10 border border-amber/20 text-amber text-sm px-5 py-2.5 rounded-xl font-medium hover:bg-amber/15 transition-colors">
                  Choose file
                </div>
              </motion.div>
            </label>

            {/* Security note */}
            <div className="flex items-center justify-center gap-2 mt-4 text-text-secondary text-xs">
              <Lock className="w-3 h-3" />
              <span>Your document is processed securely and never stored beyond 24 hours</span>
            </div>
          </motion.div>
        )}

        {state === "uploading" && (
          <motion.div
            key="uploading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-surface border border-border rounded-2xl p-8"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-surface border border-border flex items-center justify-center">
                <FileText className="w-5 h-5 text-amber" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-text-primary truncate">{file?.name}</p>
                <p className="text-xs text-text-secondary mt-0.5">
                  {(file?.size ? file.size / 1024 : 0).toFixed(0)} KB
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs text-text-secondary">
                <span>Uploading securely...</span>
                <span className="font-mono">{Math.min(Math.round(progress), 100)}%</span>
              </div>
              <div className="h-1.5 bg-border rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-amber rounded-full"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ ease: "easeOut" }}
                />
              </div>
            </div>
          </motion.div>
        )}

        {(state === "processing" || state === "done") && (
          <motion.div
            key="processing"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="bg-surface border border-border rounded-2xl p-8"
          >
            {/* Animated thinking header */}
            <div className="flex items-center justify-center gap-3 mb-8">
              {state === "done" ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <CheckCircle2 className="w-8 h-8 text-success" />
                </motion.div>
              ) : (
                <Loader2 className="w-8 h-8 text-amber animate-spin" />
              )}
              <span className="font-medium text-text-primary">
                {state === "done" ? "Analysis complete" : "Analyzing document"}
              </span>
            </div>

            {/* Processing stages */}
            <div className="space-y-3">
              {PROCESSING_STAGES.map((stage, i) => (
                <motion.div
                  key={stage}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{
                    opacity: i <= stageIndex ? 1 : 0.25,
                    x: 0,
                  }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <div
                    className={cn(
                      "w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 transition-all duration-300",
                      i < stageIndex
                        ? "bg-success border-success"
                        : i === stageIndex
                        ? "border-amber"
                        : "border-border"
                    )}
                  >
                    {i < stageIndex && (
                      <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 10 8">
                        <path d="M1 4L3.5 6.5L9 1" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                    {i === stageIndex && state !== "done" && (
                      <span className="w-1.5 h-1.5 rounded-full bg-amber animate-pulse" />
                    )}
                  </div>
                  <span
                    className={cn(
                      "text-sm transition-colors duration-300",
                      i < stageIndex
                        ? "text-text-secondary line-through decoration-border"
                        : i === stageIndex
                        ? "text-text-primary"
                        : "text-border"
                    )}
                  >
                    {stage}
                  </span>
                </motion.div>
              ))}
            </div>

            {state === "done" && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-sm text-success mt-6"
              >
                Redirecting to your report...
              </motion.p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
