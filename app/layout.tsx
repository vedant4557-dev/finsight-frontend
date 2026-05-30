import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FinSight AI — Don't lose ₹5–10L on your home loan",
  description:
    "AI-powered loan document analysis. We find hidden clauses banks don't explain. Avg savings ₹3.2L.",
  keywords: ["home loan", "loan analysis", "hidden clauses", "fintech India", "loan document"],
  openGraph: {
    title: "FinSight AI — Don't lose ₹5–10L on your home loan",
    description: "Find hidden clauses banks don't explain. Free loan document analysis.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-bg text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
